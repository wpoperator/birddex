from models import SightingIn, SightingOut, BirdOut, UserOut
from queries.pool import pool

# import json


class SightingRepo:
    def create_user_sighting(self, info: SightingIn) -> SightingIn:
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                        INSERT INTO sightings
                            (date, lat, lng, image, user_id, bird_id)
                        VALUES (%s, %s, %s, %s, %s, %s)
                        RETURNING
                            id,
                            date,
                            lat,
                            lng,
                            image,
                            user_id,
                            bird_id
                        """,
                        [
                            info.date,
                            info.lat,
                            info.lng,
                            info.image,
                            info.user_id,
                            info.bird_id,
                        ],
                    )
                    id = db.fetchone()[0]
                    return SightingIn(
                        id=id,
                        date=info.date,
                        lat=info.lat,
                        lng=info.lng,
                        image=info.image,
                        user_id=info.user_id,
                        bird_id=info.bird_id,
                    )
        except Exception as e:
            return {"message": str(e)}

    def get_user_sightings(
        self, user_id: int, name_type: str, common_name: str
    ) -> SightingOut:
        # print(user_id, name_type, common_name)
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                            SELECT
                                sightings.id,
                                sightings.date,
                                sightings.lat,
                                sightings.lng,
                                sightings.image,
                                users.id,
                                users.email,
                                users.first_name,
                                users.last_name,
                                users.location,
                                users.lat,
                                users.lng,
                                birds.id,
                                birds.common_name,
                                birds.sci_name,
                                birds.conservation_status,
                                birds.image
                            FROM
                                sightings
                            JOIN
                                birds ON sightings.bird_id = birds.id
                            JOIN
                                users ON sightings.user_id = users.id
                            WHERE
                                sightings.user_id = {} AND {} = {};
                            """.format(
                            user_id, name_type, common_name
                        )
                    )
                    dataset = db.fetchall()
                    # print(dataset)
                    sightings = [
                        SightingOut(
                            id=data[0],
                            date=data[1],
                            lat=data[2],
                            lng=data[3],
                            image=data[4],
                            user=UserOut(
                                id=data[5],
                                email=data[6],
                                first_name=data[7],
                                last_name=data[8],
                                location=data[9],
                                lat=data[10],
                                lng=data[11],
                            ),
                            bird=BirdOut(
                                id=data[12],
                                common_name=data[13],
                                sci_name=data[14],
                                conservation_status=data[15],
                                image=data[16],
                            ),
                        )
                        for data in dataset
                    ]
                    return sightings
        except Exception as e:
            return {"message": str(e)}

    # def update_sighting_details(self, info: SightingIn) -> SightingOut:
    #     # print(user_id, name_type, common_name)
    #     try:
    #         with pool.connection() as conn:
    #             with conn.cursor() as db:
    #                 db.execute(
    #                     """
    #                     UPDATE sightings
    #                     SET
    #                         lat = %s,
    #                         lng = %s,
    #                         image = '%s',
    #                         bird_id = %s
    #                     FROM users, birds
    #                     WHERE sightings.id = 3
    #                     AND sightings.user_id = 2
    #                     AND sightings.bird_id = 4
    #                     RETURNING
    #                             sightings.id,
    #                             sightings.date,
    #                             sightings.lat,
    #                             sightings.lng,
    #                             sightings.image,
    #                             users.id,
    #                             users.email,
    #                             users.first_name,
    #                             users.last_name,
    #                             users.location,
    #                             users.lat,
    #                             users.lng,
    #                             birds.id,
    #                             birds.common_name,
    #                             birds.sci_name,
    #                             birds.conservation_status,
    #                             birds.image;
    #                     """,
    #                     [90.0, 10.0, "testing", 6],
    #                 )
    #                 data = db.fetchone()[0]
    #                 return SightingOut(
    #                     id=data[0],
    #                     date=data[1],
    #                     lat=data[2],
    #                     lng=data[3],
    #                     image=data[4],
    #                     user=UserOut(
    #                         id=data[5],
    #                         email=data[6],
    #                         first_name=data[7],
    #                         last_name=data[8],
    #                         location=data[9],
    #                         lat=data[10],
    #                         lng=data[11],
    #                     ),
    #                     bird=BirdOut(
    #                         id=data[12],
    #                         common_name=data[13],
    #                         sci_name=data[14],
    #                         conservation_status=data[15],
    #                         image=data[16],
    #                     ),
    #                 )
    #     except Exception as e:
    #         return {"message": str(e)}

    def delete_sighting(self, sighting_id: int) -> bool:
        print(sighting_id)
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        """
                        DELETE FROM sightings
                        WHERE id = {};
                        """.format(
                            sighting_id
                        )
                    )
                    return True
        except Exception as e:
            return {"message": str(e)}
