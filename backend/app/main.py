
from fastapi import FastAPI

from app.api.routes.documents import router as documents_router

app = FastAPI(
    title="EduResearch AI",
    description="Agentic Academic Research Assistant",
    version="1.0.0"
)

app.include_router(documents_router)


@app.get("/")
def home():
    return {
        "message": "EduResearch AI Backend is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
