
import os
from pymongo import MongoClient
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

MONGODB_URI = os.getenv("MONGODB_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME")

if not MONGODB_URI:
    raise ValueError("MONGODB_URI not found in .env file")

if not DATABASE_NAME:
    raise ValueError("DATABASE_NAME not found in .env file")

# Connect to MongoDB
client = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=5000
)

database = client[DATABASE_NAME]

# Verify connection
def check_database_connection():
    try:
        client.admin.command("ping")
        print("MongoDB Connected Successfully!")
        return True
    except Exception as e:
        print("MongoDB Connection Error:", str(e))
        return False
