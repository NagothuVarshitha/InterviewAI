"""
Initialize the database tables. Run this once after creating the DATABASE and setting `DATABASE_URL`.

Usage:
    python -m app.init_db
"""
from app.database import engine
from app import models

def init_db():
    print("Creating database tables...")
    models.Base.metadata.create_all(bind=engine)
    print("Done")

if __name__ == '__main__':
    init_db()
