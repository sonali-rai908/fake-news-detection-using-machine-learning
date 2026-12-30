
from pathlib import Path
from functools import lru_cache

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


DATASET_PATH = (
    Path(__file__).resolve().parents[1]
    / "dataset"
    / "cleaned_news.csv"
)


@lru_cache(maxsize=1)
def load_similarity_data():
    """Load and vectorize the news dataset once."""

    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset file not found: {DATASET_PATH}"
        )

    try:
        df = pd.read_csv(DATASET_PATH, encoding="utf-8")
    except UnicodeDecodeError:
        df = pd.read_csv(DATASET_PATH, encoding="latin-1")

    required_columns = {"title", "text", "subject", "date", "label"}

    missing_columns = required_columns - set(df.columns)

    if missing_columns:
        raise ValueError(
            f"Dataset is missing columns: {', '.join(missing_columns)}"
        )

    df = df.fillna("")

    df["title"] = df["title"].astype(str).str.strip()
    df["text"] = df["text"].astype(str).str.strip()
    df["subject"] = df["subject"].astype(str).str.strip()
    df["date"] = df["date"].astype(str).str.strip()

    # Use headline and article body for comparison.
    df["comparison_text"] = (
        df["title"] + " " + df["text"]
    ).str.strip()

    df = df[df["comparison_text"].str.len() >= 10]
    df = df.drop_duplicates(
        subset=["comparison_text"]
    ).reset_index(drop=True)

    if df.empty:
        raise ValueError("The news dataset contains no usable articles.")

    vectorizer = TfidfVectorizer(
        stop_words="english",
        max_features=50000,
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.95,
        sublinear_tf=True
    )

    matrix = vectorizer.fit_transform(df["comparison_text"])

    return df, vectorizer, matrix


def find_similar_news(news_text: str, limit: int = 5):
    """Find the most textually similar dataset articles."""

    query = str(news_text).strip()

    if len(query) < 10:
        raise ValueError(
            "Please enter at least 10 characters of news text."
        )

    if len(query) > 20000:
        raise ValueError(
            "News text cannot exceed 20,000 characters."
        )

    df, vectorizer, matrix = load_similarity_data()

    query_vector = vectorizer.transform([query])

    if query_vector.nnz == 0:
        return []

    scores = cosine_similarity(
        query_vector,
        matrix
    ).flatten()

    ranked_indices = scores.argsort()[::-1]

    results = []

    for index in ranked_indices:
        similarity = float(scores[index]) * 100

        # Ignore extremely weak textual matches.
        if similarity < 5:
            break

        row = df.iloc[index]

        results.append({
            "title": row["title"],
            "news_text": row["text"][:2500],
            "subject": row["subject"],
            "date": row["date"],
            "dataset_label": str(row["label"]),
            "similarity": round(similarity, 2)
        })

        if len(results) >= limit:
            break

    return results
