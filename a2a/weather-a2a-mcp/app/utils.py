import json
from typing import Any
import httpx




BASE_URL='https://api.weather.gov'
USER_AGENT="weather-agent"
REQUEST_TIMEOUT = 20.0
GEOCODE_TIMEOUT = 10.0




http_client = httpx.AsyncClient(
    base_url=BASE_URL, 
    headers = {'User-Agent' : USER_AGENT, 'Accept': 'application/geo+json'},
    timeout = REQUEST_TIMEOUT, 
    follow_redirects = True
)



# --- Server Execution & Shutdown ---
async def shutdown_event():
    """Gracefully close the httpx client."""
    await http_client.aclose()
    
    

async def get_weather_response(endpoint: str) -> dict[str, Any] | None:
    """Make a request to the NWS API using shared client with error handling

    Args:
        endpoint (str): _description_

    Returns:
        dict[str, Any] | None: _description_
    """
    
    try:
        response = await http_client.get(endpoint)
        response.raise_for_status()
        return response.json()
    except  httpx.HTTPStatusError:
        return None
    except httpx.TimeoutException:
        return None
    except httpx.RequestError:
        return None
    except json.JSONDecodeError:
        return None
    except Exception: 
        return None
    




def format_alert(feature: dict[str, Any]) -> str:
    """Format an alert feature into a readable string

    Args:
        feature (dict[str, Any]): _description_

    Returns:
        str: _description_
    """
    
    props = feature.get('properties', {})
    return f"""
            Event: {props.get('event', 'Unknown Event')}
            Area: {props.get('areaDesc', 'N/A')}
            Severity: {props.get('severity', 'N/A')}
            Certainty: {props.get('certainty', 'N/A')}
            Urgency: {props.get('urgency', 'N/A')}
            Effective: {props.get('effective', 'N/A')}
            Expires: {props.get('expires', 'N/A')}
            Description: {safe_text(props.get('description'), 'No description provided.')}
            Instructions: {safe_text(props.get('instruction'), 'No instructions provided.')}
            """.strip()
            
            
            
def safe_text(value: Any, default: str = "") -> str:
    return value.strip() if isinstance(value, str) else default
            

def format_forecast_period(period: dict[str, Any]) -> str:
    """Formats a single forecast period into a readable string."""
    return f"""
        {period.get('name', 'Unknown Period')}:
            Temperature: {period.get('temperature', 'N/A')}°{period.get('temperatureUnit', 'F')}
            Wind: {period.get('windSpeed', 'N/A')} {period.get('windDirection', 'N/A')}
            Short Forecast: {period.get('shortForecast', 'N/A')}
            Detailed Forecast: {period.get('detailedForecast', 'No detailed forecast            provided.').strip()}
        """






async def get_forecast(latitude: float, longitude: float) -> str:
    """Get the weather forecast for a specific location using latitude and longitude.

    Args:
        latitude: The latitude of the location (e.g., 34.05).
        longitude: The longitude of the location (e.g., -118.25).
    """
    # Input validation
    if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
        return 'Invalid latitude or longitude provided. Latitude must be between -90 and 90, Longitude between -180 and 180.'

    # NWS API requires latitude,longitude format with up to 4 decimal places
    point_endpoint = f'/points/{latitude:.4f},{longitude:.4f}'
    points_data = await get_weather_response(point_endpoint)

    if points_data is None or 'properties' not in points_data:
        return f'Unable to retrieve NWS gridpoint information for {latitude:.4f},{longitude:.4f}.'

    # Extract forecast URLs from the gridpoint data
    forecast_url = points_data['properties'].get('forecast')

    if not forecast_url:
        return f'Could not find the NWS forecast endpoint for {latitude:.4f},{longitude:.4f}.'

    # Make the request to the specific forecast URL
    forecast_data = None
    try:
        response = await http_client.get(forecast_url)
        response.raise_for_status()
        forecast_data = response.json()
    except httpx.HTTPStatusError:
        pass  # Error handled by returning None below
    except httpx.RequestError:
        pass  # Error handled by returning None below
    except json.JSONDecodeError:
        pass  # Error handled by returning None below
    except Exception:
        pass  # Error handled by returning None below

    if forecast_data is None or 'properties' not in forecast_data:
        return 'Failed to retrieve detailed forecast data from NWS.'

    periods = forecast_data['properties'].get('periods')
    if not periods:
        return 'No forecast periods found for this location from NWS.'

    # Format the first 5 periods
    forecasts = [format_forecast_period(period) for period in periods[:5]]

    return '\n---\n'.join(forecasts)
