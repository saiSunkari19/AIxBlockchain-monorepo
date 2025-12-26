
from .utils import get_weather_response, format_alert,get_forecast
from geopy.exc import GeocoderServiceError, GeocoderTimedOut
from geopy.geocoders import Nominatim
from .utils import USER_AGENT, GEOCODE_TIMEOUT



# --- Geocoding Setup ---
# Initialize the geocoder (Nominatim requires a unique user_agent)
geolocator = Nominatim(user_agent=USER_AGENT)



async def get_alerts_core(state: str) -> str:
    """Get active weather alerts for a specific US State

    Args:
        state (str): the two-letters US state code (e.g., CA, NY, TX). Case-insensitive

    Returns:
        str: _description_
    """
    
    if not isinstance(state, str) or len(state)!=2 or not state.isalpha():
        return "Invalid input,. Please provide a two-letters US State Code (e.g., CA)."
    state_code = state.upper()
    
    endpoint = f'/alerts/active/area/{state_code}'
    data = await get_weather_response(endpoint=endpoint)
    
    if data is None:
        return f'Failed to retrieve weather alerts for {state_code}'
    features = data.get('features')
    if not features:
        return f'No active weather alerts found for {state_code}'
    alerts = [format_alert(feature) for feature in features [:3]]
    
    return '\n----\n'.join(alerts)





async def get_forecast_by_city_core(city: str, state: str) -> str:
    """Get the weather forecast for a specific US city and state by first finding its coordinates.

    Args:
        city: The name of the city (e.g., "Los Angeles", "New York").
        state: The two-letter US state code (e.g., CA, NY). Case-insensitive.
    """
    # --- Input Validation ---
    if not city or not isinstance(city, str):
        return 'Invalid city name provided.'
    if (
        not state
        or not isinstance(state, str)
        or len(state) != 2
        or not state.isalpha()
    ):
        return 'Invalid state code. Please provide the two-letter US state abbreviation (e.g., CA).'

    city_name = city.strip()
    state_code = state.strip().upper()
    # Construct a query likely to yield a US result
    query = f'{city_name}, {state_code}, USA'

    # --- Geocoding ---
    location = None
    try:
        # Synchronous geocode call
        location = geolocator.geocode(query, timeout=GEOCODE_TIMEOUT)

    except GeocoderTimedOut:
        return f"Could not get coordinates for '{city_name}, {state_code}': The location service timed out."
    except GeocoderServiceError:
        return f"Could not get coordinates for '{city_name}, {state_code}': The location service returned an error."
    except Exception:
        # Catch any other unexpected errors during geocoding
        return f"An unexpected error occurred while finding coordinates for '{city_name}, {state_code}'."

    # --- Handle Geocoding Result ---
    if location is None:
        return f"Could not find coordinates for '{city_name}, {state_code}'. Please check the spelling or try a nearby city."

    latitude = location.latitude
    longitude = location.longitude

    # --- Reuse existing forecast logic with obtained coordinates ---
    return await get_forecast(latitude, longitude)




