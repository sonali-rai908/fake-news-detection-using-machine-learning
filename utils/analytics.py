
from collections import Counter


def calculate_analytics(history: list) -> dict:
    """Calculate statistics from the user's prediction history."""

    total = len(history)

    counts = Counter(
        item.get("prediction")
        for item in history
    )

    real_count = counts.get("REAL", 0)
    fake_count = counts.get("FAKE", 0)

    average_confidence = (
        sum(float(item.get("confidence", 0)) for item in history)
        / total
        if total else 0
    )

    return {
        "total_predictions": total,
        "real_predictions": real_count,
        "fake_predictions": fake_count,
        "real_percentage": round(
            real_count / total * 100, 2
        ) if total else 0,
        "fake_percentage": round(
            fake_count / total * 100, 2
        ) if total else 0,
        "average_confidence": round(
            average_confidence, 2
        )
    }
