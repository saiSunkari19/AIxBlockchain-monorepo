import logging
import os, click, uvicorn 


from a2a.server.apps import A2AStarletteApplication
from a2a.server.request_handlers import DefaultRequestHandler
from a2a.server.tasks import InMemoryTaskStore
from a2a.types import (
    AgentCapabilities, 
    AgentCard, 
)

from dotenv import load_dotenv
from google.adk.artifacts import InMemoryArtifactService 
from google.adk.memory.in_memory_memory_service import InMemoryMemoryService 
from google.adk.runners import Runner 
from google.adk.sessions import InMemorySessionService 


from app.agent import(
root_agent,
)

from app.agent_executor import(
    LedgerLensExecutor
)
from app.skills import(
    get_all_alchemy_skills
)


load_dotenv()

logging.basicConfig()

DEFAULT_HOST="0.0.0.0"
DEFAULT_PORT=8080

def main(host:str = DEFAULT_HOST, port:int = DEFAULT_PORT):
    
    # Verify Keys 
    if os.getenv("MODEL_SOURCE") == 'google' and not os.getenv("GOOGLE_API_KEY"):
        raise ValueError(
            'GOOGLE_API_KEY environment variable not set and '
        ) 
    
    if os.getenv("MODEL_SOURCE") == 'openai' and not os.getenv("OPENAI_API_KEY")  and not  os.getenv("OPENAI_API_BASE"):
        raise ValueError(
            'OPENAI_API_KEY or OPENAI_API_BASE  environment variables not set. '
        ) 
        
 
    app_url = os.environ.get('APP_URL', f'http://{host}:{port}')
    
    agent_card = AgentCard(
        name="Ledger Lens Agent", 
        description='''LedgerLens is a neutral, MCP-backed A2A agent that provides on-chain insights:
        token prices, historical price data, wallet token/NFT holdings, transfers, and transaction history. 
        Under the hood LedgerLens uses an MCP server (e.g., an Alchemy MCP server) for blockchain tooling, but the agent itself is vendor-agnostic and exposes those capabilities via an A2A AgentCard so other A2A clients/agents can discover and use it.
Blockchain Features:
- Query cryptocurrency prices (current and historical)
- Check wallet token balances across multiple networks
- View transaction history and asset transfers
- Discover NFT collections
- Execute transactions and swaps
        
        ''', 
        url=app_url, 
        version="1.0.0", 
        default_input_modes = ['text'], 
        default_output_modes= ['text'], 
        capabilities = AgentCapabilities(streaming=True), 
        skills = get_all_alchemy_skills()
    )
    
    adk_agent = root_agent
    
    runner = Runner(
        app_name = agent_card.name, 
        agent = adk_agent, 
        artifact_service = InMemoryArtifactService(), 
        session_service = InMemorySessionService(), 
        memory_service = InMemoryMemoryService(),
    )
    
    agent_executor = LedgerLensExecutor(runner, agent_card)
    request_handler = DefaultRequestHandler(
        agent_executor=agent_executor, task_store = InMemoryTaskStore()
    )
    
    a2a_app = A2AStarletteApplication(
        agent_card = agent_card, http_handler = request_handler
    )
    
    uvicorn.run(a2a_app.build(), host=host, port=port)
    


@click.command()
@click.option('--host', 'host', default=DEFAULT_HOST)
@click.option('--port', 'port', default=DEFAULT_PORT)
def cli(host: str, port: int):
    main(host, port)


if __name__ == '__main__':
    cli()
    