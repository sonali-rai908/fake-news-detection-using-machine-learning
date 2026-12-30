
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from utils.prediction_service import predict_news


app = FastAPI(
    title="News Suraksha API",
    description="AI-powered Fake News Detection API",
    version="1.0.0"
)


# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request model
class NewsRequest(BaseModel):
    news_text: str = Field(
        ...,
        min_length=10,
        max_length=20000
    )


# API home route
@app.get("/")
def home():
    return {
        "message": "News Suraksha API is running",
        "status": "online"
    }


# Fake news prediction route
@app.post("/predict")
def detect_news(request: NewsRequest):

    try:
        result = predict_news(request.news_text)

        return {
            "success": True,
            "prediction": result["prediction"],
            "confidence": result["confidence"]
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Prediction failed. Please try again."
        )
