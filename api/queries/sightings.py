from models import SightingIn, SightingOut, BirdOut, UserOut
from queries.pool import pool

import json


class SightingRepo:
    def get_user_sighting(
        self, user_id: int, name_type: str, common_name: str
    ):
        print(user_id, common_name)
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                        SELECT *, birds.*
                        FROM sightings
                        INNER JOIN birds ON sightings.bird_id = birds.id
                        WHERE sightings.user_id = {}
                        AND birds.common_name = '{}'
                        """.format(
                            user_id, common_name
                        )
                    )
                    dataset = db.fetchall()
                    print(dataset)
                    sightings = [
                        SightingIn(
                            id=data[0],
                            date=data[1],
                            lat=data[2],
                            lng=data[3],
                            image=data[4],
                            bird_id=data[5],
                            user_id=data[6],
                        )
                        for data in dataset
                    ]

                    return sightings
        except Exception as e:
            return {"message": str(e)}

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
            return {"message": str(e)}
