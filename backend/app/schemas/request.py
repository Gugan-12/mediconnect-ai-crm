from pydantic import BaseModel


class InteractionRequest(BaseModel):
    notes: str