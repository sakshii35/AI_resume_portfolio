
from datetime import datetime
from bson import ObjectId

from backend.database import database

conversation_collection = database["conversations"]


def save_message(candidate_id: str, role: str, content: str):
    conversation_collection.update_one(
        {"candidate_id": candidate_id},
        {
            "$setOnInsert": {
                "candidate_id": candidate_id,
                "created_at": datetime.utcnow()
            },
            "$push": {
                "messages": {
                    "role": role,
                    "content": content,
                    "timestamp": datetime.utcnow()
                }
            },
            "$set": {
                "updated_at": datetime.utcnow()
            }
        },
        upsert=True
    )


def get_conversation(candidate_id: str):
    return conversation_collection.find_one(
        {"candidate_id": candidate_id},
        {"_id": 0}
    )
