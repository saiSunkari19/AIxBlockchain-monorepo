from google.adk.agents.llm_agent import LlmAgent
from google.adk.models.lite_llm import LiteLlm

# Funtion Tool
from app.supported_tools import get_alerts_core, get_forecast_by_city_core

# MCP 
from google.adk.tools.mcp_tool.mcp_toolset import (
    McpToolset, 
    StdioServerParameters,
)

from google.adk.tools.mcp_tool.mcp_session_manager import(
    StdioConnectionParams,
)

from dotenv  import load_dotenv
load_dotenv()
import os


root_agent = LlmAgent(
    name ="weather_agent", 
    model=LiteLlm(model=os.getenv("OPENAI_MODEL_NAME")), 
    instruction="""You are a specialized weather forecast assistant. 
        Your primary function is to utilize the provided tools to retrieve and relay weather information in response to user queries. 
        You must rely exclusively on these tools for data and refrain from inventing information. 
        Use `get_alerts_core` to give current weather status. 
        Use `get_forecast_by_city_core` to forecast It will need City and State as Input.
        Don't use multiple tools at a time. Use any of the tool to give result. 
        Ensure that all responses include the detailed output with limit of 50-300 words max from the tools used and are formatted in Markdown""",
        tools=[get_alerts_core, get_forecast_by_city_core], # Function Tool
        # tools = [
        #     McpToolset(
                
        #         connection_params = StdioConnectionParams(
        #             server_params =  StdioServerParameters(
        #             command ="python", 
        #             args = ["-m" "app.mcp"], 
        #             ), 
        #             timeout = 40.0
        #     )
        #     )
        # ],
)