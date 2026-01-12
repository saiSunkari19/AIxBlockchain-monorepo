import logging
from typing import TYPE_CHECKING
from a2a.server.agent_execution import AgentExecutor
from a2a.server.agent_execution.context import RequestContext
from a2a.server.events.event_queue import EventQueue
from a2a.server.tasks import TaskUpdater

from a2a.types import (
    AgentCard, 
    FilePart, 
    FileWithBytes, 
    FileWithUri, 
    Part, 
    TaskState, 
    TextPart, 
    UnsupportedOperationError,
)

from a2a.utils.errors import ServerError 
from google.adk import Runner 
from google.genai import types 


if TYPE_CHECKING:
    from google.adk.sessions.session import Session


logger = logging.getLogger(__name__)
logger.setLevel(logging.DEBUG)


# Constants 
DEFAULT_USER_ID = 'self'

class LedgerLensExecutor(AgentExecutor):
    """An AgentExecutor that runs an ADK-based Agent for LedgerLens.

    Args:
        AgentExecutor (_type_): _description_
    """
    
    
    
    def __init__(self, runner: Runner, card: AgentCard):
        self.runner = runner
        self.card = card 
        self.active_sessions: set[str] = set()
        
    
    async def _process_request(
        self, 
        new_message: types.Content, 
        session_id: str, 
        task_updater : TaskUpdater,
    )-> None:
        session_obj = await self._upsert_session(session_id)
        
        session_id = session_obj.id
        self.active_sessions.add(session_id)
        
        try:
            async for event in self.runner.run_async(
                session_id = session_id, 
                user_id = DEFAULT_USER_ID, 
                new_message = new_message
            ):
                
                if event.is_final_response():
                    parts = [
                        self.convert_genai_part_to_a2a(part)
                        for part in event.content.parts
                        if(part.text or part.file_data or part.inline_data)
                    ]
                    
                    logger.debug('Yielding final response :%s', parts)
                    
                    await task_updater.add_artifact(parts)
                    await task_updater.update_status(
                        TaskState.completed, final = True
                    )
                    break
                
                if not event.get_function_calls():
                    logger.debug(' Yielding update response ')
                    await task_updater.update_status(
                        TaskState.working, 
                        message = task_updater.new_agent_message(
                            [
                                self.convert_genai_part_to_a2a(part)
                                for part in event.content.parts
                                if (
                                    part.text 
                                    or part.file_data
                                    or part.inline_data
                                )
                            ]
                        )
                    )
                else:
                    logger.debug('Skipping event')
        finally:
            self.active_sessions.discard(session_id)
            
    async def execute(self, context: RequestContext, event_queue: EventQueue):
        # Run the agent until either complete or the task is suspended
        
        updater = TaskUpdater(event_queue, context.task_id, context.context_id)
        
        # Immediately notify that tht task is submitted
        if not context.current_task:
            await updater.update_status(TaskState.submitted)
            
        await updater.update_status(TaskState.working)
        await self._process_request(
            types.UserContent(
                parts = [
                    self.convert_a2a_part_to_genai(part)
                    for part in context.message.parts
                ],
            ), 
            context.context_id, 
            updater
        )

        logger.debug('[ledger_lens] execute exiting')
        
    async def cancel(self, context: RequestContext, event_queue: EventQueue):
        """Cancel the executor for the given context

        Currently logs the cancellation attempts as the underlying ADK runner
        doesn't support direct cancellation of ongoing tasks.
        Args:
            context (RequestContext): _description_
            event_queue (EventQueue): _description_
        """
        
        session_id = context.context_id 
        if session_id in self.active_sessions:
            logger.info(
                f'Cancellation requested for inactive weather session: {session_id}'
            )
            
            self.active_sessions.discard(session_id)
        else:
            logger.debug(
                f'Cancellation requested for inactive weather session: {session_id}'
            )
        raise ServerError(error=UnsupportedOperationError)
    
    
    async def _upsert_session(self, session_id: str) -> 'Session':
        """Retrieves a session if it exists, otherwise creates new one.
        
        Ensure that async session service methods are properly awaited

        Args:
            session_id (str): _description_

        Returns:
            Session: _description_
        """
        
        
        session = await self.runner.session_service.get_session(
            app_name = self.runner.app_name, 
            user_id = DEFAULT_USER_ID, 
            session_id = session_id,
        )
        
        if not  session:
            session = await self.runner.session_service.create_session(
                app_name=self.runner.app_name, 
                user_id = DEFAULT_USER_ID, 
                session_id= session_id
            )
        return session
    
    def convert_a2a_part_to_genai(self, part:Part) -> types.Part:
        """Convert a single A2A Part type into a Google Gen AI Part type.

        Args:
            part (Part): The A2A Part to convert

        Returns:
            types.Part: The equivalent Google Gen AI Part
        """
        
        part = part.root 
        if isinstance(part, TextPart):
            return types.Part(text=part.text)
        if isinstance(part, FilePart):
            if isinstance(part.file, FileWithUri):
                return types.Part(
                    file_data = types.FileData(
                        file_uri = part.file.uri, mime_type= part.file.mime_type
                    )
                )
            if isinstance(part.file, FileWithBytes):
                return types.Part(
                    inline_data=types.Blob(
                        data=part.file.bytes, mime_type=part.file.mime_type
                    )
                )
            raise ValueError(f'Unsupported file type: {type(part.file)}')
        raise ValueError(f'Unsupported part type: {type(part)}')
    
    
    def convert_genai_part_to_a2a(self, part: types.Part) -> Part:
        """Convert a single Google Gen AI Part type into a A2A Part type.

        Args:
            part (types.Part): The Google Gen AI Part to convert

        Returns:
            Part:  The equivalent A2A Part
        """
        
        if part.text:
            return TextPart(text=part.text)
        if part.file_data:
            return FilePart(
                file=FileWithUri(
                    uri=part.file_date.file_uri,
                    mime_type=part.file_data.mime_type,
                )
            )
        if part.inline_data:
            return Part(
                root=FilePart(
                    file=FileWithBytes(
                        bytes=part.inline_data.data, 
                        mime_type = part.inline_data.mime_type,
                    )
                )
            )
            
        raise ValueError(f'Unsupported part type: {part}')