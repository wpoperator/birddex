from typing import Union, List

from fastapi import (
    Depends,
    HTTPException,
    status,
    Response,
    APIRouter,
    Request,
)

from queries.sightings import SightingRepo

from models import HttpError, SightingIn, SightingOut, SightingInBase

router = APIRouter()


# Create Sighting
@router.post(
    "/api/users/{user_id}/sightings/", response_model=SightingIn | HttpError
)
async def create_sighting(
    info: SightingInBase,
    request: Request,
    response: Response,
    user_id: int,
    repo: SightingRepo = Depends(),
) -> SightingIn:
    print(info)
    try:
        sighting = repo.create_user_sighting(
            SightingIn(user_id=user_id, **info.dict())
        )
    except (Exception, BaseException) as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot create sighting. Exception: {str(e)}",
        )
    return sighting


# Get Sighting
@router.get(
    "/api/users/{user_id}/sightings",
    response_model=Union[List[SightingOut], SightingOut, None],
)
async def get_sighting_by_user(
    request: Request,
    response: Response,
    user_id: int,
    common_name: str | None = None,
    repo: SightingRepo = Depends(),
) -> Union[List[SightingOut], SightingOut, None]:
    try:
        if common_name:
            sightings = repo.get_user_sighting(
                user_id, "birds.common_name", common_name
            )
        else:
            sightings = repo.get_user_sighting(user_id, "'1'", "1")
    except (Exception, BaseException) as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot list bird. Exception: {str(e)}",
        )

    return sightings
