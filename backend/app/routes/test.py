from fastapi import APIRouter

router = APIRouter()

@router.get("/test")
def test_api():
    """Simple test endpoint to verify the backend is working.

    Returns a small JSON payload. Useful for smoke tests and demos.
    """
    return {"message": "InterviewAI backend is running"}
