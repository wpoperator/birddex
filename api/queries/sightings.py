from models import SightingIn, SightingOut, BirdOut, UserOut
from queries.pool import pool

import json


class SightingRepo:
    # def get_user_sighting(self, name_type: str, name: str):
    #     try:
    #         with pool.connection() as conn:
    #             with conn.cursor() as db:
    #                 db.execute(
    #                     """
    #                     SELECT *
    #                     FROM birds
    #                     WHERE {} = '{}'
    #                     """.format(
    #                         name_type, name
    #                     )
    #                 )
    #                 dataset = db.fetchall()
    #                 birds = [
    #                     BirdOut(
    #                         id=data[0],
    #                         common_name=data[1],
    #                         sci_name=data[2],
    #                         conservation_status=data[3],
    #                         image=data[4],
    #                     )
    #                     for data in dataset
    #                 ]

    #                 return birds
    #     except Exception as e:
    #         print(e)
    #         return {"message": "error"}

    def create_user_sighting(self, info: SightingIn) -> SightingIn:
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                        INSERT INTO sightings
                            (date, lat, lng, image, bird_id, user_id)
                        VALUES (%s, %s, %s, %s, %s, %s)
                        RETURNING
                            id,
                            date,
                            lat,
                            lng,
                            image,
                            bird_id,
                            user_id
                        """,
                        [
                            info.date,
                            info.lat,
                            info.lng,
                            info.image,
                            info.bird_id,
                            info.user_id,
                        ],
                    )
                    id = db.fetchone()[0]
                    return SightingIn(
                        id=id,
                        date=info.date,
                        lat=info.lat,
                        lng=info.lng,
                        image=info.image,
                        bird_id=info.bird_id,
                        user_id=info.user_id,
                    )
        except Exception as e:
            print(e)
            return {"message": "error"}
