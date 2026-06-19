from sqlalchemy.orm import Session
from app.models.user import User


def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, email: str, hashed_password: str, full_name: str = None):
    user = User(email=email, hashed_password=hashed_password, full_name=full_name)
    db.add(user)
    try:
        db.commit()
        db.refresh(user)
        return user
    except Exception as exc:
        db.rollback()
        print("[crud.user.create_user] Database commit failed:", type(exc).__name__, exc)
        raise


def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.id == user_id).first()
