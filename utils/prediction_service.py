
import re
import joblib
from pathlib import Path


# Project root directory
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "final_model.joblib"
VECTORIZER_PATH = BASE_DIR / "models" / "tfidf_vectorizer.joblib"


def clean_text(text: str) -> str:
    """Clean news text using the training preprocessing logic."""

    text = str(text).lower()
    text = re.sub(r'http\S+|www\S+', '', text)
    text = re.sub(r'<.*?>', '', text)
    text = re.sub(r'[^a-z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()

    return text


def load_ml_assets():
    """Load the trained model and TF-IDF vectorizer."""

    if not MODEL_PATH.exists():
        raise FileNotFoundError(f"Model not found: {MODEL_PATH}")

    if not VECTORIZER_PATH.exists():
        raise FileNotFoundError(
            f"Vectorizer not found: {VECTORIZER_PATH}"
        )

    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)

    return model, vectorizer


def predict_news(news_text: str) -> dict:
    """Predict whether the supplied news belongs to REAL or FAKE."""

    if not isinstance(news_text, str) or not news_text.strip():
        raise ValueError("Please enter some news text.")

    cleaned_text = clean_text(news_text)

    if not cleaned_text:
        raise ValueError(
            "No usable text remains after preprocessing."
        )

    model, vectorizer = load_ml_assets()

    transformed_text = vectorizer.transform([cleaned_text])

    predicted_label = int(model.predict(transformed_text)[0])

    label_mapping = {
        1: "REAL",
        0: "FAKE"
    }

    if predicted_label not in label_mapping:
        raise ValueError("Unexpected prediction label from model.")

    prediction = label_mapping[predicted_label]

    probabilities = model.predict_proba(transformed_text)[0]
    model_classes = list(model.classes_)

    predicted_class_index = model_classes.index(predicted_label)
    confidence = float(probabilities[predicted_class_index]) * 100

    return {
        "prediction": prediction,
        "confidence": round(confidence, 2),
        "cleaned_text": cleaned_text
    }
