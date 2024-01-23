from typing import Tuple, Union, Dict
import os
GOOGLE_API_KEY = (os.environ["GOOGLE_API_KEY"])
from urllib.parse import quote
import json, requests

def get_location(location: str) -> Union[Tuple[float,float],Dict[str, str]]:
    location = quote(location)
    geocode_url = f"https://maps.googleapis.com/maps/api/geocode/json?address={location}&key={GOOGLE_API_KEY}"

    try:

        geocode_response = requests.get(geocode_url)
        geocode = json.loads(geocode_response.content)

    except Exception as e:
        return {"message": "Failed to retrieve" + e}

    try:

        lat = geocode["results"][0]["geometry"]["location"]["lat"]
        lng = geocode["results"][0]["geometry"]["location"]["lng"]
        return lat, lng

    except (KeyError, IndexError) as e:
        return 0.0,0.0
