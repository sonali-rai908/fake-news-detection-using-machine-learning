from typing import Optional

from utils.similarity_service import find_similar_news
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, EmailStr

from utils.prediction_service import predict_news
from utils.database import (
    save_prediction,
    get_prediction_history,
    delete_prediction
)
from utils.supabase_client import get_supabase_client
from authentication.auth import (
    signup_user,
    login_user,
    logout_user,
    send_password_reset
)


app = FastAPI(
    title="News Suraksha API",
    description="AI-powered Fake News Detection API",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -------------------- REQUEST MODELS --------------------

class NewsRequest(BaseModel):
    news_text: str = Field(..., min_length=10, max_length=20000)


class SignupRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class EmailRequest(BaseModel):
    email: EmailStr


class LogoutRequest(BaseModel):
    access_token: str
    refresh_token: str


# -------------------- HELPER FUNCTIONS --------------------

def get_user_from_token(access_token: str):
    """Validate access token and return authenticated user."""

    try:
        client = get_supabase_client()
        response = client.auth.get_user(access_token)
        user = response.user

        if not user:
            raise ValueError("Invalid user session.")

        return user

    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired authentication session."
        )


def get_token_from_header(authorization: Optional[str]):
    """Extract Bearer token from Authorization header."""

    if not authorization:
        return None

    scheme, _, token = authorization.partition(" ")

    if scheme.lower() != "bearer" or not token:
        raise HTTPException(
            status_code=401,
            detail="Invalid authorization header."
        )

    return token


def get_response_data(response):
    """Extract user and session data from Supabase response."""

    user = getattr(response, "user", None)
    session = getattr(response, "session", None)

    return user, session


def serialize_user(user):
    """Return the user fields required by the frontend."""

    if not user:
        return None

    return {
        "id": user.id,
        "email": user.email,
        "user_metadata": getattr(user, "user_metadata", {}) or {}
    }


def serialize_session(session):
    """Return session tokens when Supabase provides a session."""

    if not session:
        return None

    return {
        "access_token": session.access_token,
        "refresh_token": session.refresh_token
    }


# -------------------- GENERAL --------------------

@app.get("/")
def home():
    return {
        "message": "News Suraksha API is running",
        "status": "online"
    }


# -------------------- AUTHENTICATION --------------------

@app.post("/auth/signup")
def signup(request: SignupRequest):
    try:
        response = signup_user(
            request.email,
            request.password,
            request.full_name.strip()
        )

        user, session = get_response_data(response)

        return {
            "success": True,
            "message": (
                "Account created successfully."
                if session else
                "Account created. Please verify your email."
            ),
            "user": serialize_user(user),
            "session": serialize_session(session)
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Signup failed. Please check your details."
        )


@app.post("/auth/login")
def login(request: LoginRequest):
    try:
        response = login_user(request.email, request.password)
        user, session = get_response_data(response)

        if not user or not session:
            raise HTTPException(
                status_code=401,
                detail="Login failed. Please verify your credentials."
            )

        return {
            "success": True,
            "message": "Login successful.",
            "user": serialize_user(user),
            "session": serialize_session(session)
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )


@app.post("/auth/logout")
def logout(request: LogoutRequest):
    try:
        logout_user(
            request.access_token,
            request.refresh_token
        )

        return {
            "success": True,
            "message": "Logout successful."
        }

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Logout failed."
        )


@app.post("/auth/password-reset")
def password_reset(request: EmailRequest):
    try:
        send_password_reset(request.email)

        return {
            "success": True,
            "message": "Password reset email sent if the account exists."
        }

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to process password reset request."
        )


# -------------------- NEWS PREDICTION --------------------

@app.post("/predict")
def detect_news(
    request: NewsRequest,
    authorization: Optional[str] = Header(default=None)
):
    try:
        result = predict_news(request.news_text)

        prediction = result["prediction"]
        confidence = float(result["confidence"])

        saved = False
        saved_prediction = None

        access_token = get_token_from_header(authorization)

        if access_token:
            user = get_user_from_token(access_token)

            inserted_records = save_prediction(
                access_token=access_token,
                user_id=user.id,
                news_text=request.news_text,
                prediction=prediction,
                confidence=confidence
            )

            if inserted_records:
                saved_prediction = inserted_records[0]
                saved = True

        return {
            "success": True,
            "prediction": prediction,
            "confidence": confidence,
            "saved_to_history": saved,
            "saved_prediction": saved_prediction
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        print("PREDICTION ERROR:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Prediction failed. Please try again."
        )

# -------------------- PREDICTION HISTORY --------------------

@app.get("/history")
def history(authorization: Optional[str] = Header(default=None)):
    access_token = get_token_from_header(authorization)

    if not access_token:
        raise HTTPException(
            status_code=401,
            detail="Login is required to view prediction history."
        )

    get_user_from_token(access_token)

    try:
        records = get_prediction_history(access_token)

        return {
            "success": True,
            "total": len(records),
            "history": records
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve prediction history."
        )


@app.delete("/history/{prediction_id}")
def remove_history(
    prediction_id: str,
    authorization: Optional[str] = Header(default=None)
):
    access_token = get_token_from_header(authorization)

    if not access_token:
        raise HTTPException(
            status_code=401,
            detail="Login is required."
        )

    get_user_from_token(access_token)

    try:
        deleted = delete_prediction(
            access_token,
            prediction_id
        )

        if not deleted:
            raise HTTPException(
                status_code=404,
                detail="Prediction record not found."
            )

        return {
            "success": True,
            "message": "Prediction deleted successfully."
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to delete prediction."
        )


# -------------------- ANALYTICS --------------------

@app.get("/analytics")
def analytics(authorization: Optional[str] = Header(default=None)):
    access_token = get_token_from_header(authorization)

    if not access_token:
        raise HTTPException(
            status_code=401,
            detail="Login is required to view analytics."
        )

    get_user_from_token(access_token)

    try:
        records = get_prediction_history(access_token)

        total = len(records)

        real_count = sum(
            1 for item in records
            if item["prediction"] == "REAL"
        )

        fake_count = sum(
            1 for item in records
            if item["prediction"] == "FAKE"
        )

        average_confidence = (
            sum(float(item["confidence"]) for item in records) / total
            if total else 0
        )

        return {
            "success": True,
            "total_predictions": total,
            "real_count": real_count,
            "fake_count": fake_count,
            "real_percentage": round(real_count / total * 100, 2) if total else 0,
            "fake_percentage": round(fake_count / total * 100, 2) if total else 0,
            "average_confidence": round(average_confidence, 2)
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to calculate analytics."
        )


# -------------------- SIMILAR NEWS FINDER --------------------

@app.post("/similar-news")
def similar_news(request: NewsRequest):
    try:
        matches = find_similar_news(
            news_text=request.news_text,
            limit=5
        )

        return {
            "success": True,
            "total_matches": len(matches),
            "similar_news": matches
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except FileNotFoundError as error:
        print("SIMILAR NEWS DATASET ERROR:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Similar news dataset could not be found."

        )

    except Exception as error:
        print("SIMILAR NEWS ERROR:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to search similar news right now."
        )
