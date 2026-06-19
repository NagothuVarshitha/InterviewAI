from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
import traceback
from app.schemas.user import UserOut
from app.schemas.token import Token
from app.schemas.auth import UserRegister, UserLogin
from app.database import get_db
from app.crud.user import get_user_by_email, create_user
from app.utils.security import hash_password, verify_password
from app.utils.jwt import create_access_token

router = APIRouter()


@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def register(user_in: UserRegister, db: Session = Depends(get_db)):
    """Register a new user with email and password.

    Passwords are hashed before storing. Returns the created user (without password).
    """
    print("[auth.register] Incoming request:", {
        "email": user_in.email,
        "full_name": user_in.full_name,
        "password_length": len(user_in.password) if user_in.password else 0,
    })

    existing = get_user_by_email(db, user_in.email)
    if existing:
        print("[auth.register] Duplicate email detected:", user_in.email)
        raise HTTPException(status_code=400, detail="Email already exists")

    hashed = hash_password(user_in.password)

    try:
        user = create_user(
            db,
            email=user_in.email,
            hashed_password=hashed,
            full_name=user_in.full_name,
        )
        print("[auth.register] User created successfully:", user.email)
        return user
    except IntegrityError as exc:
        db.rollback()
        print("[auth.register] IntegrityError:", exc)
        print(traceback.format_exc())
        raise HTTPException(status_code=400, detail="Email already exists")
    except Exception as exc:
        db.rollback()
        print("[auth.register] Registration failed:", type(exc).__name__, str(exc))
        print("[auth.register] Full traceback:")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Registration error: {type(exc).__name__}: {str(exc)}")


@router.post("/login", response_model=Token)
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    """Authenticate user and return a JWT access token.

    The token contains the `user_id` claim and should be included in the
    `Authorization: Bearer <token>` header for protected requests.
    """
    try:
        print("[auth.login] Attempting login for email:", credentials.email)
        user = get_user_by_email(db, credentials.email)
        if not user:
            raise HTTPException(status_code=401, detail="Invalid credentials")
        if not verify_password(credentials.password, user.hashed_password):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        access_token = create_access_token({"user_id": user.id})
        return {"access_token": access_token, "token_type": "bearer"}
    except HTTPException:
        raise
    except Exception as exc:
        print("[auth.login] Login failed:", type(exc).__name__, exc)
        raise HTTPException(status_code=500, detail="Internal server error")
