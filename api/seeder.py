from psycopg_pool import ConnectionPool
import os
import json
import asyncio

from authenticator import authenticator

from models import UserIn, SightingIn

from queries.users import UsersRepo
from queries.sightings import SightingsRepo


async def seed_data():
    await asyncio.sleep(10)
    print("sleep complete")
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
                    data = """
                [
                    {
                        "date": "2024-01-24",
                        "location": "Maurice A. Ferré Park",
                        "image": "https://images.unsplash.com/photo-1642963033178-b7c0515e7d84",
                        "user_id": 1,
                        "bird_id": 131
                    },
                    {
                        "date": "2024-01-22",
                        "location": "Alice Wainwright Park",
                        "image": "https://images.unsplash.com/photo-1677088441517-4ee9e91d84a2",
                        "user_id": 1,
                        "bird_id": 141
                    },
                    {
                        "date": "2024-01-21",
                        "location": "Vizcaya Museum and Gardens",
                        "image": "https://images.unsplash.com/photo-1657352392735-030771a297a9",
                        "user_id": 1,
                        "bird_id": 9
                    },
                    {
                        "date": "2024-01-17",
                        "location": "Oleta River State Park",
                        "image": "https://images.unsplash.com/photo-1644202962502-b45482d7d506",
                        "user_id": 1,
                        "bird_id": 133
                    },
                    {
                        "date": "2024-01-06",
                        "location": "Tropical Park, FL",
                        "image": "https://images.unsplash.com/photo-1597259982251-831b77146a69",
                        "user_id": 1,
                        "bird_id": 136
                    },
                    {
                        "date": "2024-01-02",
                        "location": "Key Biscayne",
                        "image": "https://images.unsplash.com/photo-1574105079505-4dc356ca0cff",
                        "user_id": 1,
                        "bird_id": 101
                    }
                ]
                        """
                    sightings_repo = SightingsRepo()

                    sightings = json.loads(data)
                    for sighting in sightings:
                        sightings_repo.create(SightingIn(**sighting))

                    print("Seeding Sightings table complete")
                    return True

            seed_users()
            seed_sightings()
