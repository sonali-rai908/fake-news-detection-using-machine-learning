
from utils.supabase_client import get_supabase_client


TABLE_NAME = "prediction_history"


def save_prediction(
    access_token: str,
    user_id: str,
    news_text: str,
    prediction: str,
    confidence: float
):
    """Save a prediction for the authenticated user."""

    if not access_token or not user_id:
        raise ValueError("Authenticated user details are required.")

    if prediction not in ("REAL", "FAKE"):
        raise ValueError("Invalid prediction value.")

    if not 0 <= confidence <= 100:
        raise ValueError("Confidence must be between 0 and 100.")

    client = get_supabase_client(access_token)

    data = {
        "user_id": user_id,
        "news_text": news_text,
        "prediction": prediction,
        "confidence": confidence
    }

    response = (
        client.table(TABLE_NAME)
        .insert(data)
        .execute()
    )

    return response.data


def get_prediction_history(
    access_token: str,
    limit: int = 100
):
    """Retrieve the current user's prediction history."""

    if not access_token:
        raise ValueError("Authentication token is required.")

    client = get_supabase_client(access_token)

    response = (
        client.table(TABLE_NAME)
        .select("*")
        .order("created_at", desc=True)
        .limit(limit)
        .execute()
    )

    return response.data or []


def delete_prediction(
    access_token: str,
    prediction_id: str
):
    """Delete a prediction belonging to the authenticated user."""

    if not access_token or not prediction_id:
        raise ValueError("Required details are missing.")

    client = get_supabase_client(access_token)

    response = (
        client.table(TABLE_NAME)
        .delete()
        .eq("id", prediction_id)
        .execute()
    )

    return response.data
