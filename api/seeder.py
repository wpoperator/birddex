from psycopg_pool import ConnectionPool
import os
import json
import asyncio

from authenticator import authenticator

from models import UserIn, SightingIn

from queries.users import UsersRepo
from queries.birds import BirdsRepo
from queries.sightings import SightingsRepo


async def seed_data():
    await asyncio.sleep(10)
    pool = ConnectionPool(conninfo=os.environ["DATABASE_URL"])
    with pool.connection() as conn:
        with conn.cursor() as cur:

            def seed_users():
                data_test = cur.execute("SELECT COUNT(*) FROM users")
                if data_test.fetchone()[0] != 0:
                    pass
                else:
                    data = """
                        [
                            {
                                "email": "user1@example.com",
                                "password": "hash1",
                                "first_name": "Emily",
                                "last_name": "Johnson",
                                "location": "Miami, FL"
                            },
                            {
                                "email": "user2@example.com",
                                "password": "hash2",
                                "first_name": "Michael",
                                "last_name": "Davis",
                                "location": "Denver, CO"
                            },
                            {
                                "email": "user3@example.com",
                                "password": "hash3",
                                "first_name": "Sophia",
                                "last_name": "Hernandez",
                                "location": "Seattle, WA"
                            },
                            {
                                "email": "user4@example.com",
                                "password": "hash4",
                                "first_name": "Daniel",
                                "last_name": "Clark",
                                "location": "San Francisco, CA"
                            },
                            {
                                "email": "user5@example.com",
                                "password": "hash5",
                                "first_name": "Olivia",
                                "last_name": "Garcia",
                                "location": "Austin, TX"
                            }
                        ]
                        """
                    users_repo = UsersRepo()

                    users = json.loads(data)
                    for user in users:
                        hash_password = authenticator.hash_password(
                            user["password"]
                        )
                        users_repo.create(UserIn(**user), hash_password)

                    print("Seeding Users table complete")
                    return True

            def seed_sightings():
                data_test = cur.execute("SELECT COUNT(*) FROM sightings")
                if data_test.fetchone()[0] != 0:
                    pass
                else:
                    sightings = {
                        "White Ibis": """{
                            "date": "2024-01-22",
                            "location": "Alice Wainwright Park",
                            "image":
            "https://images.unsplash.com/photo-1677088441517-4ee9e91d84a2",
                            "user_id": 1
                        }""",
                        "Brown Pelican": """{
                            "date": "2024-01-24",
                            "location": "Maurice A. Ferré Park",
                            "image":
            "https://images.unsplash.com/photo-1679092026845-56313d1ba0d5",
                            "user_id": 1
                        }""",
                        "Great Egret": """{
                            "date": "2024-01-17",
                            "location": "Oleta River State Park",
                            "image":
            "https://images.unsplash.com/photo-1640399689606-7078c9dd1aad",
                            "user_id": 1
                        }""",
                        "Least Tern": """{
                            "date": "2024-01-06",
                            "location": "Crandon Park",
                            "image":
            "https://images.unsplash.com/photo-1597243690562-97c8dde8deee",
                            "user_id": 1
                        }""",
                        "Piping Plover": """{
                            "date": "2024-01-02",
                            "location": "Key Biscayne",
                            "image":
            "https://images.unsplash.com/photo-1598218024077-96a2fbe60c06",
                            "user_id": 1
                        }""",
                        "Anhinga": """{
                            "date": "2024-01-02",
                            "location": "South Beach",
                            "image":
            "https://images.unsplash.com/photo-1625596802721-5288a9a3f8fd",
                            "user_id": 1
                        }""",
                        "Roseate Spoonbill": """{
                            "date": "2024-01-02",
                            "location": "North Miami Beach",
                            "image":
            "https://images.unsplash.com/photo-1659383260076-da518c7c841b",
                            "user_id": 1
                        }""",
                        "Pelagic Cormorant": """{
                            "date": "2024-01-02",
                            "location": "Vizcaya Museum and Gardens",
                            "image":
            "https://images.unsplash.com/photo-1700701277764-f22286138171",
                            "user_id": 1
                        }""",
                    }

                    birds_repo = BirdsRepo()
                    sightings_repo = SightingsRepo()
                    for sighting in sightings:
                        sighting_dict = json.loads(sightings[sighting])
                        # Get bird by common_name
                        bird_data = birds_repo.get_bird_by_nametype(
                            "common_name", sighting
                        )
                        # Add key "bird_id" with value of Birds table id
                        sighting_dict["bird_id"] = bird_data[0].dict()["id"]
                        sightings_repo.create(SightingIn(**sighting_dict))

                    print("Seeding Sightings table complete")
                    return True

            seed_users()
            seed_sightings()
