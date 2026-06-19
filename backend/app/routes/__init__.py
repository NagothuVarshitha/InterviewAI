from fastapi import APIRouter

api_router = APIRouter()

from . import auth, resume, interview, health, test, simple  # noqa: E402,F401

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(resume.router, prefix="/resumes", tags=["resumes"])
api_router.include_router(interview.router, prefix="/interview", tags=["interview"])
api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(test.router, prefix="", tags=["test"])
api_router.include_router(simple.router, prefix="/simple", tags=["simple"])
