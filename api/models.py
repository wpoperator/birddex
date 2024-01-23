from pydantic import BaseModel
from jwtdown_fastapi.authentication import Token


# User classes
class UserIn(BaseModel):
    email: str
    password: str
    first_name: str
    last_name: str
    location: str


class UserOut(BaseModel):
    id: int
    email: str
    first_name: str
    last_name: str
    location: str
    lat: float
    lng: float


class UserOutWithPassword(UserOut):
    hash_password: str


class UserForm(BaseModel):
    username: str
    password: str


class UserToken(Token):
    user: UserOut


class HttpError(BaseModel):
    detail: str


class DuplicateUserError(ValueError):
    pass


# Bird Classes
class BirdIn(BaseModel):
    common_name: str
    sci_name: str
    conservation_status: str
    image: str


class BirdOut(BaseModel):
    id: int
    common_name: str
    sci_name: str
    conservation_status: str
    image: str


# Observation Classes
class Observation(BaseModel):
    common_name: str
    sci_name: str
    location: str
    image: str | None
