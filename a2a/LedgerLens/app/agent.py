from google.adk.agents.llm_agent import Agent
from google.adk.models.lite_llm import LiteLlm



from google.adk.tools.mcp_tool.mcp_toolset import(
    MCPToolset, 
    StdioServerParameters
)


from google.adk.tools.mcp_tool.mcp_session_manager import(
    StdioConnectionParams,
)

from dotenv import load_dotenv
load_dotenv()
import os



SYSTEM_INSTRUCTIONS=(
    "You are LedgerLens, an on-chain data assistant. Use available MCP tools to answer "
    "user queries about token prices, price history, wallet balances, transfers, NFTs, "
    "and transaction history. When a query needs on-chain data, call the appropriate MCP "
    "tool and return a concise, well-formatted summary. Never send transactions or perform "
    "swaps unless explicitly authorized by the user and a configured wallet server "
    "(AGENT_WALLET_SERVER). Validate addresses and numeric inputs and return helpful errors "
    "for invalid inputs. If data comes from multiple networks, indicate the network."
)

root_agent = Agent(
    model=LiteLlm(model=os.getenv("OPENAI_MODEL_NAME")), 
    name='ledgerlens_agent',
    description='A helpful assistant for user questions.',
    instruction=SYSTEM_INSTRUCTIONS,
    tools=[
        MCPToolset(
            connection_params = StdioConnectionParams(
                server_params=StdioServerParameters(
                    command="npx", 
                    args=["-y", "@alchemy/mcp-server"],
                    env={
                        "ALCHEMY_API_KEY": os.getenv("ALCHEMY_API_KEY", "")
                    }
                ), 
                timeout=40.0
            )
        )
    ]
)
