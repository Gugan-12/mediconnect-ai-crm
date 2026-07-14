from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.interaction import router as interaction_router
from app.database.connection import engine
from app.database.models import Base


app = FastAPI(
    title="MediConnect AI",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)

app.include_router(

    interaction_router,

    prefix="/api/interactions",

    tags=["Interaction"]

)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "MediConnect AI Backend Running"
    }