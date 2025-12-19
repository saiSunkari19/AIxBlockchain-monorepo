import logging

from typing import Any
from uuid import uuid4

import httpx


from a2a.client import A2ACardResolver, A2AClient 
from a2a.types import (
    AgentCard, 
    MessageSendParams, 
    SendMessageRequest, 
    SendStreamingMessageRequest,
)

from a2a.utils.constants import(
    AGENT_CARD_WELL_KNOWN_PATH,
    EXTENDED_AGENT_CARD_PATH,
)



async def main()-> None:
    logging.basicConfig(level=logging.INFO)
    logger = logging.getLogger(__name__)
    
    
    base_url ="http://localhost:9999"
    
    timeout = httpx.Timeout(60.0, connect=10.0)
    
    async with httpx.AsyncClient(timeout=timeout) as httpx_client:
        resolver = A2ACardResolver(
            httpx_client = httpx_client, 
            base_url=base_url
        )
    
        final_agent_card_to_use: AgentCard | None = None
        
        
        try:
            logger.info(
                f'Attempting to fetch public card from: {base_url}{AGENT_CARD_WELL_KNOWN_PATH}'
            )
            _public_card = (
                await resolver.get_agent_card()
            )
            
            logger.info('Sucessfully fetched public agent card')
            logger.info(
                _public_card.model_dump_json(indent=2, exclude_none=True)
                
            )
            
            final_agent_card_to_use = _public_card
            
            logger.info(
                    '\nUsing PUBLIC agent card for client initialization (default).'
                )
            
            if _public_card.supports_authenticated_extended_card:
                try:
                    logger.info(
                            '\nPublic card supports authenticated extended card. '
                            'Attempting to fetch from: '
                            f'{base_url}{EXTENDED_AGENT_CARD_PATH}'
                        )
                    
                    auth_header_dict = {
                        'Authorization' : 'Bearer  dummy-token-extend'
                    }
                    
                    _extended_card = await resolver.get_agent_card(
                        releative_card_path = EXTENDED_AGENT_CARD_PATH, 
                        http_kwargs= {'heeaders' : auth_header_dict}
                    )
                    
                    logger.info(
                            'Successfully fetched authenticated extended agent card:'
                        )
                    logger.info(
                        _extended_card.model_dump_json(
                            indent=2, exclude_none=True
                        )
                    )
                    final_agent_card_to_use = (
                        _extended_card  # Update to use the extended card
                    )
                    logger.info(
                        '\nUsing AUTHENTICATED EXTENDED agent card for client '
                        'initialization.'
                    )
                except Exception as e_extended:
                    logger.warning(
                        f'Failed to fetch extended agent card: {e_extended}. '
                        'Will proceed with public card.',
                        exc_info=True,
                    )
            elif (
                    _public_card
                ):  # supports_authenticated_extended_card is False or None
                    logger.info(
                        '\nPublic card does not indicate support for an extended card. Using public card.'
                    )

        except Exception as e:
            logger.error(
                f'Critical error fetching public agent card: {e}', exc_info=True
            )
            raise RuntimeError(
                'Failed to fetch the public agent card. Cannot continue.'
            ) from e
        
    
        client = A2AClient(
            httpx_client=httpx_client, agent_card=final_agent_card_to_use
        )
        logger.info('A2AClient initialized.')
        
        
        send_message_payload:dict[str, Any] = {
            'message':{
                'role': 'user', 
                'parts': [
                    {
                        'kind': 'text', 
                        'text': 'how much is 10usd in INR'
                    }
                ],
                'message_id': uuid4().hex,
                
            }
        }
        
        request = SendMessageRequest(
            id=str(uuid4), params = MessageSendParams(**send_message_payload)
        )
        
        response = await client.send_message(request)
        print(response.model_dump(mode='json', exclude_none=True))

        
        
        ## Multiturn

        send_message_payload_multiturn: dict[str, Any] = {
                'message': {
                    'role': 'user',
                    'parts': [
                        {
                            'kind': 'text',
                            'text': 'How much is the exchange rate for 1 USD?',
                        }
                    ],
                    'message_id': uuid4().hex,
                },
            }
        request = SendMessageRequest(
            id=str(uuid4()),
            params=MessageSendParams(**send_message_payload_multiturn),
        )

        response = await client.send_message(request)
        print(response.model_dump(mode='json', exclude_none=True))
        
        task_id = response.root.result.id 
        context_id = response.root.result.context_id 
        
        second_send_message_payload_multiturn: dict[str, Any] = {
                'message': {
                    'role': 'user',
                    'parts': [{'kind': 'text', 'text': 'CAD'}],
                    'message_id': uuid4().hex,
                    'task_id': task_id,
                    'context_id': context_id,
                },
            }

        second_request = SendMessageRequest(
            id=str(uuid4()),
            params=MessageSendParams(**second_send_message_payload_multiturn),
        )

        second_response = await client.send_message(second_request)
        print(second_response.model_dump(mode='json', exclude_none=True))

        
        # --8<-- [start:send_message_streaming]

        streaming_request = SendStreamingMessageRequest(
            id=str(uuid4()), params=MessageSendParams(**send_message_payload)
        )

        stream_response = client.send_message_streaming(streaming_request)

        async for chunk in stream_response:
            print(chunk.model_dump(mode='json', exclude_none=True))


    

if __name__ == '__main__':
    import asyncio
    
    asyncio.run(main())