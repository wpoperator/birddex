from fastapi.testclient import TestClient
from authenticator import authenticator
from main import app
from models import Observation, UserOut
from typing import Tuple, List

client = TestClient(app)


def fake_get_obs(
    lat_lng: Tuple[float, float] | None = None
) -> List[Observation] | None:

    return [
        Observation(
            common_name="American Kestrel",
            sci_name="Falco sparverius",
            location="Greencastle Reservoir",
            image="https://images.unsplash.com/"
            "photo-1554236091-484dddfc8502",
        ),
        Observation(
            common_name="Wild Turkey",
            sci_name="Meleagris gallopavo",
            location="12281 Dragoon Trail, Mishawaka, "
            "Indiana, US (41.626, -86.104)",
            image="https://images.unsplash.com/"
            "photo-1549274205-480f304ad040",
        ),
        Observation(
            common_name="Turkey Vulture",
            sci_name="Cathartes aura",
            location="east park",
            image="https://images.unsplash.com/"
            "photo-1541440678366-ebb314356d69",
        ),
    ]


def fake_get_current_account_data():
    return UserOut(
        id=1,
        email="beowulf@geats.com",
        first_name="Emily",
        last_name="Johnson",
        location="Miami, FL",
        lat=81.265,
        lng=-13.151,
    )


def test_get_obs_nearby():
    # Arrange
    app.dependency_overrides[
        authenticator.get_current_account_data
    ] = fake_get_current_account_data

    observations = [
        {
            "common_name": "American Kestrel",
            "sci_name": "Falco sparverius",
            "location": "Greencastle Reservoir",
            "image": "https://images.unsplash.com/"
            "photo-1554236091-484dddfc8502",
        },
        {
            "common_name": "Wild Turkey",
            "sci_name": "Meleagris gallopavo",
            "location": "12281 Dragoon Trail, Mishawaka, "
            "Indiana, US (41.626, -86.104)",
            "image": "https://images.unsplash.com/"
            "photo-1549274205-480f304ad040",
        },
        {
            "common_name": "Turkey Vulture",
            "sci_name": "Cathartes aura",
            "location": "east park",
            "image": "https://images.unsplash.com/"
            "photo-1541440678366-ebb314356d69",
        },
    ]

    # Act
    response = client.get("/ebirds/nearby")

    # Assert
    assert response.status_code == 200
    assert response.json() == observations

    # Clean up
    app.dependency_overrides = {}
