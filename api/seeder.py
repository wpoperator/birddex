from psycopg_pool import ConnectionPool
import os
import json

from models import BirdIn, SightingIn

# from queries.users import UsersRepo
from queries.birds import BirdsRepo
from queries.sightings import SightingsRepo


def seed_data():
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
                                "id": 1,
                                "email": "user1@example.com",
                                "hash_password": "hash1",
                                "first_name": "Amily",
                                "last_name": "Johnson",
                                "location": "Miami, FL",
                                "lat": 25.7617,
                                "lng": -80.1918
                            },
                            {
                                "id": 2,
                                "email": "user2@example.com",
                                "hash_password": "hash2",
                                "first_name": "Michael",
                                "last_name": "Davis",
                                "location": "Denver, CO",
                                "lat": 39.7392,
                                "lng": -104.9903
                            },
                            {
                                "id": 3,
                                "email": "user3@example.com",
                                "hash_password": "hash3",
                                "first_name": "Sophia",
                                "last_name": "Hernandez",
                                "location": "Seattle, WA",
                                "lat": 47.6062,
                                "lng": -122.3321
                            },
                            {
                                "id": 4,
                                "email": "user4@example.com",
                                "hash_password": "hash4",
                                "first_name": "Daniel",
                                "last_name": "Clark",
                                "location": "San Francisco, CA",
                                "lat": 37.7749,
                                "lng": -122.4194
                            },
                            {
                                "id": 5,
                                "email": "user5@example.com",
                                "hash_password": "hash5",
                                "first_name": "Olivia",
                                "last_name": "Garcia",
                                "location": "Austin, TX",
                                "lat": 30.2500,
                                "lng": -97.7500
                            }
                        ]
                        """
                    # users_repo = UsersRepo()

                    users = json.loads(data)
                    try:
                        with pool.connection() as conn:
                            with conn.cursor() as db:
                                for user in users:
                                    db.execute(
                                        """
                                        INSERT INTO users
                                            (email, hash_password, first_name,
                                            last_name, location, lat, lng)
                                        VALUES (%s, %s, %s, %s, %s, %s, %s)
                                        RETURNING id
                                        """,
                                        [
                                            user["email"],
                                            user["hash_password"],
                                            user["first_name"],
                                            user["last_name"],
                                            user["location"],
                                            user["lat"],
                                            user["lng"],
                                        ],
                                    )
                        print("Seeding Users table complete.")
                        return True
                    except Exception as e:
                        return {"Error populating Users table: ": e}

            def seed_birds():
                data_test = cur.execute("SELECT COUNT(*) FROM birds")
                if data_test.fetchone()[0] != 0:
                    pass
                else:
                    data = """
                        {
                        "entities": [
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1643650997626-0124dbb98261",
                                "https://images.unsplash.com/photo-1644610901347-b05ec91bb9b2",
                                "https://images.unsplash.com/photo-1641995171363-9bc67bfb1b7c"
                            ],
                            "lengthMin": "47",
                            "lengthMax": "51",
                            "name": "Black-bellied Whistling-Duck",
                            "id": 1,
                            "sciName": "Dendrocygna autumnalis",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1542252223-c7f5b1142f93",
                                "https://images.unsplash.com/photo-1663238039107-87c35fbaee67"
                            ],
                            "lengthMin": "69",
                            "lengthMax": "83",
                            "name": "Snow Goose",
                            "id": 4,
                            "sciName": "Anser caerulescens",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1634506264722-0d6e457efc16"
                            ],
                            "lengthMin": "59",
                            "lengthMax": "64",
                            "name": "Ross's Goose",
                            "wingspanMin": "113",
                            "id": 5,
                            "wingspanMax": "116",
                            "sciName": "Anser rossii",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1654981853680-2e7830d61cae"
                            ],
                            "lengthMin": "63",
                            "lengthMax": "65",
                            "name": "Cackling Goose",
                            "wingspanMin": "108",
                            "id": 8,
                            "wingspanMax": "111",
                            "sciName": "Branta hutchinsii",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1513209395699-7a1e7f745942",
                                "https://images.unsplash.com/photo-1484704324500-528d0ae4dc7d"
                            ],
                            "lengthMin": "76",
                            "lengthMax": "110",
                            "name": "Canada Goose",
                            "wingspanMin": "127",
                            "id": 9,
                            "wingspanMax": "170",
                            "sciName": "Branta canadensis",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1582730463790-3c3864de6cbf",
                                "https://images.unsplash.com/photo-1661141464435-858f68c4b8f0"
                            ],
                            "lengthMin": "127",
                            "lengthMax": "152",
                            "name": "Mute Swan",
                            "wingspanMin": "208",
                            "id": 10,
                            "wingspanMax": "238",
                            "sciName": "Cygnus olor",
                            "region": [
                                "North America",
                                "Western Europe"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1649577452407-7a1d8d8723ea",
                                "https://images.unsplash.com/photo-1649577452686-29836dfde598"
                            ],
                            "lengthMin": "138",
                            "lengthMax": "158",
                            "name": "Trumpeter Swan",
                            "id": 11,
                            "sciName": "Cygnus buccinator",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1626405687101-0d7ec3acdc10",
                                "https://images.unsplash.com/photo-1626405687098-89ac5d6a6252"
                            ],
                            "lengthMin": "120",
                            "lengthMax": "147",
                            "name": "Tundra Swan",
                            "id": 12,
                            "family": "Anatidae",
                            "region": [
                                "North America",
                                "Western Europe"
                            ],
                            "sciName": "Cygnus columbianus",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1604338834026-0aec6ac202bf",
                                "https://images.unsplash.com/photo-1535586315911-7fafb6a273f7",
                                "https://images.unsplash.com/photo-1657352392735-030771a297a9"
                            ],
                            "lengthMin": "66",
                            "lengthMax": "84",
                            "name": "Muscovy Duck",
                            "wingspanMin": "137",
                            "id": 13,
                            "wingspanMax": "152",
                            "sciName": "Cairina moschata",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Declining"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1517465096483-7631c1c48b75",
                                "https://images.unsplash.com/photo-1577049212826-147af542a379"
                            ],
                            "lengthMin": "47",
                            "lengthMax": "54",
                            "name": "Wood Duck",
                            "wingspanMin": "66",
                            "id": 14,
                            "wingspanMax": "73",
                            "sciName": "Aix sponsa",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            },
                            {
                            "images": [
                                "https://images.unsplash.com/photo-1662692837581-4df7428e1c5b"
                            ],
                            "lengthMin": "36",
                            "lengthMax": "41",
                            "name": "Blue-winged Teal",
                            "wingspanMin": "56",
                            "id": 15,
                            "wingspanMax": "62",
                            "sciName": "Spatula discors",
                            "region": [
                                "North America"
                            ],
                            "family": "Anatidae",
                            "order": "Anseriformes",
                            "status": "Low Concern"
                            }
                        ]
                        }
                        """
                    birds_repo = BirdsRepo()

                    birds = json.loads(data)
                    try:
                        for bird in birds["entities"]:
                            birds_repo.create(
                                BirdIn(
                                    common_name=bird["name"],
                                    sci_name=bird["sciName"],
                                    conservation_status=bird["status"],
                                    image=bird["images"][0],
                                )
                            )

                        print("Seeding Birds table complete")
                        return True
                    except Exception as e:
                        return {"Error populating Birds table: ": e}

            def seed_sightings():
                data_test = cur.execute("SELECT COUNT(*) FROM sightings")
                if data_test.fetchone()[0] != 0:
                    pass
                else:
                    data = """
                [
                    {
                        "date": "2024-01-24",
                        "location": "Atlanta, GA",
                        "image": "test",
                        "user_id": 1,
                        "bird_id": 6
                    },
                    {
                        "date": "2024-01-24",
                        "location": "Boston, MA",
                        "image": "test",
                        "user_id": 1,
                        "bird_id": 8
                    },
                    {
                        "date": "2024-01-24",
                        "location": "Miami, FL",
                        "image": "test",
                        "user_id": 1,
                        "bird_id": 3
                    },
                    {
                        "date": "2024-01-24",
                        "location": "Detroit, MI",
                        "image": "test",
                        "user_id": 1,
                        "bird_id": 7
                    },
                    {
                        "date": "2024-01-24",
                        "location": "Chicago, IL",
                        "image": "test",
                        "user_id": 1,
                        "bird_id": 4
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
            seed_birds()
            seed_sightings()
