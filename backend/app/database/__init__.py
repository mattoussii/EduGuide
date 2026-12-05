from app.database.database import engine
from app.database.base import Base

import app.models


def init_db():
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()
    print("Database created successfully!")
