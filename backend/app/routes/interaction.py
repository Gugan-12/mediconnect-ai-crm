from fastapi import APIRouter

from app.schemas.request import InteractionRequest

from app.services.interaction_service import analyze_interaction


router = APIRouter()


@router.post("/analyze")

def analyze(request: InteractionRequest):

    return analyze_interaction(

        request.notes

    )