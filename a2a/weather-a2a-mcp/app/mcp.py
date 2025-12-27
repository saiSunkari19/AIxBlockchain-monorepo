import json
from typing import Any
import httpx
from app.supported_tools import get_alerts_core, get_forecast_by_city_core
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("weather")



# MCP Tools 

@mcp.tool()
async def get_alerts(state: str) -> str:
    """Get active weather alerts for a specific US State

    Args:
        state (str): the two-letters US state code (e.g., CA, NY, TX). Case-insensitive

    Returns:
        str:
    """
    
    return await get_alerts_core(state)



@mcp.tool()
async def get_forecast_by_city(city: str, state: str) -> str:
    """Get the weather forecast for a specific US city and state by first finding its coordinates.

    Args:
        city: The name of the city (e.g., "Los Angeles", "New York").
        state: The two-letter US state code (e.g., CA, NY). Case-insensitive.
    """
    return await get_forecast_by_city_core(city, state)



if __name__ == "__main__":
    mcp.run(transport="stdio")
    