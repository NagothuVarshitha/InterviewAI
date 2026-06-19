from fastapi import APIRouter

router = APIRouter()

@router.get("/ping")
def ping():
    """Simple health check endpoint for quick testing."""
    return {"status": "ok"}
