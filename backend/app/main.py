"""
FastAPI application entrypoint. Mounts routers and runs the app.
"""

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.routes import api_router
from app.database import engine, Base
from app import models


def create_app():
    app = FastAPI(title="InterviewAI Backend")

    # CORS Configuration
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:3000"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Create database tables
    print("[main.create_app] Ensuring database tables exist...")
    Base.metadata.create_all(bind=engine)

    # API Routes
    app.include_router(api_router, prefix="/api")

    # Exception Handlers
    @app.exception_handler(StarletteHTTPException)
    async def http_exception_handler(request: Request, exc: StarletteHTTPException):
        return JSONResponse(
            {"detail": exc.detail},
            status_code=exc.status_code
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError):
        return JSONResponse(
            {"detail": exc.errors()},
            status_code=422
        )

    @app.exception_handler(Exception)
    async def generic_exception_handler(request: Request, exc: Exception):
        print("[main.generic_exception_handler]", type(exc).__name__, exc)
        return JSONResponse(
            {"detail": "Internal server error"},
            status_code=500
        )

    return app


app = create_app()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )