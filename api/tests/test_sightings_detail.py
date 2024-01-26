from fastapi.testclient import TestClient
from fastapi import Depends
from authenticator import authenticator
from main import app
import json

from queries.sightings import SightingsRepo

from models import (
    UserOut,
    BirdOut,
    HttpError,
    SightingIn,
    SightingOut,
    SightingInBase,
)

client = TestClient(app)


class FakeSightingsRepo:
    def get(
        self, user_id: int, name_type: str, common_name: str
    ) -> SightingOut:
        sightings = [
            SightingOut(
                id=1,
                date="2024-01-22",
                location="Alice Wainwright Park",
                lat=25.7483317,
                lng=-80.2064008,
                image="https://images.unsplash.com/photo-1677088441517-4ee9e91d84a2",
                user=UserOut(
                    id=1,
                    email="user1@example.com",
                    first_name="Emily",
                    last_name="Johnson",
                    location="Miami, FL",
                    lat=25.7616798,
                    lng=-80.1917902,
                ),
                bird=BirdOut(
                    id=141,
                    common_name="White Ibis",
                    sci_name="Eudocimus albus",
                    conservation_status="Low Concern",
                    image="https://images.unsplash.com/photo-1502202758319-377d4fe4b6fa",
                ),
            )
        ]

        return sightings


class FakeShowQueries:
    def save_shows(self, engine, shows):
        pass


def fake_get_engine():
    return None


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


def test_sightings_detail():
    # Arrange
    app.dependency_overrides[
        authenticator.get_current_account_data
    ] = fake_get_current_account_data

    app.dependency_overrides[SightingsRepo] = FakeSightingsRepo

    list_of_sightings = [
        {
            "id": 1,
            "date": "2024-01-22",
            "location": "Alice Wainwright Park",
            "lat": 25.7483317,
            "lng": -80.2064008,
            "image": "https://images.unsplash.com/photo-1677088441517-4ee9e91d84a2",
            "user": {
                "id": 1,
                "email": "user1@example.com",
                "first_name": "Emily",
                "last_name": "Johnson",
                "location": "Miami, FL",
                "lat": 25.7616798,
                "lng": -80.1917902,
            },
            "bird": {
                "id": 141,
                "common_name": "White Ibis",
                "sci_name": "Eudocimus albus",
                "conservation_status": "Low Concern",
                "image": "https://images.unsplash.com/photo-1502202758319-377d4fe4b6fa",
            },
        }
    ]

    # Act

    response = client.get("/api/users/1/sightings/1")

    # Assert
    # print(response.json())
    assert response.status_code == 200
    assert response.json() == list_of_sightings

    # Clean up
    app.dependency_overrides = {}
