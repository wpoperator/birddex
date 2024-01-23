import requests
import os
import json
from queries.birds import BirdsRepo
import random
from models import Observation
from typing import Tuple, List

EBIRDS_API_KEY = os.environ.get("EBIRDS_API_KEY")


def get_obs(lat_lng: Tuple[float, float] | None = None) -> List[Observation]:
    headers = {"X-eBirdApiToken": EBIRDS_API_KEY}
    if lat_lng is None:
        params = {
            "maxResults": 50
        }
        url = "https://api.ebird.org/v2/data/obs/US/recent"
    else:
        params = {
            "lat": lat_lng[0],
            "lng": lat_lng[1],
            "maxResults": 100
        }
        url = "https://api.ebird.org/v2/data/obs/geo/recent"

    try:
        response = requests.get(url, headers=headers, params=params)
        data = json.loads(response.text)
        obs_list = []
        repo = BirdsRepo()
        i = 0
        while len(obs_list) < 3 and i < len(data):
            obs = random.choice(data)
            our_birds = repo.get_bird_by_nametype(
                "common_name",
                obs["comName"]
            )
            if len(our_birds) > 0:
                obs_list.append(
                    Observation(
                        common_name=obs["comName"],
                        sci_name=obs["sciName"],
                        location=obs["locName"],
                        image=our_birds[0].image
                    )
                )
            i += 1
        return obs_list
    except Exception as e:
        print(e)
