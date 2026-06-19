from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os
import re

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

# Log the DATABASE_URL at startup (mask password for security)
if DATABASE_URL:
    masked_url = re.sub(r'://[^:]+:([^@]+)@', r'://[user]:[****]@', DATABASE_URL)
    print(f"[database.py] Database URL (masked): {masked_url}")
else:
    print("[database.py] WARNING: DATABASE_URL environment variable not set!")

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

print("[database.py] SQLAlchemy engine created successfully")

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()