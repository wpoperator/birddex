from models import UserOutWithPassword, UserIn
from queries.pool import pool


class UsersRepo:

    def get(self, email: str):
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        '''
                        SELECT *
                        FROM users
                        WHERE email = %s
                        ''',
                        [
                            email
                        ]
                    )
                    data = db.fetchone()
                    user = UserOutWithPassword(
                        id=data[0],
                        email=data[1],
                        hash_password=data[2],
                        first_name=data[3],
                        last_name=data[4],
                        location=data[5],
                        lat=data[6],
                        lng=data[7]
                    )
                    return user
        except Exception as e:
            print(e)
            return {"message": "error"}

    def create(self, info: UserIn, hash_password: str) -> UserOutWithPassword:
        # call geocode for lat and lng
        lat = 37
        lng = -95.7
        try:
            with pool.connection() as conn:
                with conn.cursor() as db:
                    db.execute(
                        '''
                        INSERT INTO users
                            (email, hash_password, first_name,
                             last_name, location, lat, lng)
                        VALUES (%s, %s, %s, %s, %s, %s, %s)
                        RETURNING id
                        ''',
                        [
                            info.email,
                            hash_password,
                            info.first_name,
                            info.last_name,
                            info.location,
                            lat,
                            lng
                        ]
                    )
                    id = db.fetchone()[0]
                    return UserOutWithPassword(
                        id=id,
                        email=info.email,
                        hash_password=hash_password,
                        first_name=info.first_name,
                        last_name=info.last_name,
                        location=info.location,
                        lat=lat,
                        lng=lng
                    )
        except Exception as e:
            print(e)
            return {"message": "error"}
