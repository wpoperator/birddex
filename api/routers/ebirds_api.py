# router.py
from typing import List
from authenticator import authenticator
from fastapi import (
    Depends,
    HTTPException,
    status,
    APIRouter,
)

from acl.ebirds import get_obs
from models import HttpError, Observation

router = APIRouter()


@router.get("/ebirds/region", response_model=List[Observation])
async def get_obs_US():
    return get_obs()


@router.get("/ebirds/nearby", response_model=List[Observation] | None)
async def get_obs_nearby(
    account_data: dict = Depends(authenticator.get_current_account_data),
):
    try:
        data = get_obs((account_data["lat"], account_data["lng"]))
        if data is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Cannot read eBirds data",
            )
        return data
    except HTTPException:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot read user data",
        )
