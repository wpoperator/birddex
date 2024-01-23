from models import BirdIn, BirdOut
from queries.pool import pool

import json


class BirdsRepo:
    def get_bird_by_nametype(self, name_type: str, name: str):
        if name_type == "common_name":
            name = name.replace("'", "\'\'")
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                        SELECT *
                        FROM birds
                        WHERE {} = '{}'
                        """.format(name_type, name)
                    )
                    dataset = db.fetchall()
                    birds = [
                        BirdOut(
                            id=data[0],
                            common_name=data[1],
                            sci_name=data[2],
                            conservation_status=data[3],
                            image=data[4],
                        )
                        for data in dataset
                    ]

                    return birds
        except Exception as e:
            print(e)
            return {"message": "error"}

    def create(self, info: BirdIn) -> BirdOut:
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                        INSERT INTO birds
                            (common_name, sci_name, conservation_status, image)
                        VALUES (%s, %s, %s, %s)
                        RETURNING
                            id,
                            common_name,
                            sci_name,
                            conservation_status,
                            image
                        """,
                        [
                            info.common_name,
                            info.sci_name,
                            info.conservation_status,
                            info.image,
                        ],
                    )
                    id = db.fetchone()[0]
                    return BirdOut(
                        id=id,
                        common_name=info.common_name,
                        sci_name=info.sci_name,
                        conservation_status=info.conservation_status,
                        image=info.image,
                    )
        except Exception as e:
            print(e)
            return {"message": "error"}

    # Populates Birds table with test data from Nuthatch
    # (delete once poller is working)
    def populate_table(self) -> bool:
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
        birds = json.loads(data)

        for bird in birds["entities"]:
            self.create(
                BirdIn(
                    common_name=bird["name"],
                    sci_name=bird["sciName"],
                    conservation_status=bird["status"],
                    image=bird["images"][0],
                )
            )

        return True

    # def get_bird_by_id(self, bird_id: int):
    #     try:
    #         with pool.connection() as conn:
    #             with conn.cursor() as db:
    #                 db.execute(
    #                     '''
    #                     SELECT *
    #                     FROM birds
    #                     WHERE id = %s
    #                     ''',
    #                     [
    #                         bird_id
    #                     ]
    #                 )
    #                 data = db.fetchone()
    #                 bird = BirdOut(
    #                     id=data[0],
    #                     common_name=data[1],
    #                     sci_name=data[2],
    #                     conservation_status=data[3]
    #                 )
    #                 print("******* bird:", bird)
    #                 return bird
    #     except Exception as e:
    #         print(e)
    #         return {"message": "error"}

    # def list_birds(self):
    #     try:
    #         with pool.connection() as conn:
    #             with conn.cursor() as db:
    #                 db.execute(
    #                     '''
    #                     SELECT *
    #                     FROM birds
    #                     ''',
    #                     [
    #                     ]
    #                 )
    #                 dataset = db.fetchall()
    #                 birds = [BirdOut(
    #                     id=data[0],
    #                     common_name=data[1],
    #                     sci_name=data[2],
    #                     conservation_status=data[3]
    #                 ) for data in dataset]
    #                 print(birds)
    #                 return birds
    #     except Exception as e:
    #         print(e)
    #         return {"message": "error"}
