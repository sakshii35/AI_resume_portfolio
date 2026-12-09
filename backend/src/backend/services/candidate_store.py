
from backend.database import database
from backend.models.candidate import CandidateProfile
from bson import ObjectId
from bson.errors import InvalidId

candidate_collection = database["candidates"]


def update_candidate(candidate_id: str, candidate_profile: CandidateProfile):
    try:
        candidate_data = candidate_profile.model_dump()

        result = candidate_collection.update_one(
            {"_id": ObjectId(candidate_id)},
            {"$set": candidate_data}
        )

        if result.matched_count == 0:
            return False

        return True

    except InvalidId:
        return False

def save_candidate(candidate_profile: CandidateProfile):
    candidate_data = candidate_profile.model_dump()

    result = candidate_collection.insert_one(candidate_data)

    return str(result.inserted_id)


def get_candidate(candidate_id: str):
    
    try:
        candidate = candidate_collection.find_one({
            "_id": ObjectId(candidate_id)
        })

        if candidate is None:
            return None

        candidate.pop("_id", None)

        return CandidateProfile.model_validate(candidate)

    except InvalidId:
        return None
