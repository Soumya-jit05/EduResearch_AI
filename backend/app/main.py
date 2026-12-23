
from fastapi import FastAPI

app = FastAPI(
    title="EduResearch AI",
    description="Agentic Academic Research Assistant",
    version="1.0.0"
)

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
