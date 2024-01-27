from fastapi.testclient import TestClient
from main import app
import json
from queries.users import UsersRepo
from models import (
    UserIn,
    UserOutWithPassword,
)

client = TestClient(app)


class TestUsersRepo:
    def create(self, info: UserIn, hash_password
               ) -> UserOutWithPassword:
        user = [
            UserOutWithPassword(
                id=1,
                email="info.email",
                hash_password="hash_password",
                first_name="info.first_name",
                last_name="info.last_name",
                location="info.location",
                lat=37,
                lng=-97,
            )
        ]

        return user


class TestUserEndpoint:
    def test_create_user(self):
        app.dependency_overrides[UsersRepo] = TestUsersRepo

        response = client.post(
            "/users",
            json={
                "email": "BRoss@example.com",
                "password": "pw123",
                "first_name": "Bob",
                "last_name": "Ross",
                "location": "Pretty trees",
            },
        )

        expected = [
            {
                "access_token": "string",
                "token_type": "Bearer",
                "user": {
                    "id": 1,
                    "email": "BRoss@example.com",
                    "first_name": "Bob",
                    "last_name": "Ross",
                    "location": "Pretty trees",
                    "lat": 37,
                    "lng": -97,
                },
            }
        ]
        response = client.get("/api/users")

        assert response.status_code == 200
        assert response.json() == expected

        app.dependency_overrides = {}
