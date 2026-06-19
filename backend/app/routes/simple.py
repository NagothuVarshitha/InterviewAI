from fastapi import APIRouter

router = APIRouter()

@router.get("/ping-simple")
def ping_simple():
    """Very small route to verify that OpenAPI and docs are working."""
    return {"message": "Simple API route is working"}
