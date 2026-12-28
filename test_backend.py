
from getpass import getpass

from authentication.auth import login_user, logout_user
from utils.prediction_service import predict_news
from utils.database import (
    save_prediction,
    get_prediction_history,
    delete_prediction
)
from utils.analytics import calculate_analytics


def run_backend_test():

    print("\n===== BACKEND INTEGRATION TEST =====\n")

    email = input("Enter registered email: ").strip()
    password = getpass("Enter password: ")

    access_token = None
    refresh_token = None
    saved_prediction_id = None

    try:
        # 1. LOGIN TEST
        response = login_user(email, password)

        if not response.user or not response.session:
            raise Exception("Login failed or session unavailable.")

        access_token = response.session.access_token
        refresh_token = response.session.refresh_token
        user_id = response.user.id

        print("[PASS] User login successful")

        # 2. ML PREDICTION TEST
        news = (
            "The government announced a new education policy today."
        )

        result = predict_news(news)

        print("[PASS] ML prediction successful")
        print("Prediction:", result["prediction"])
        print("Confidence:", result["confidence"], "%")

        # 3. DATABASE INSERT TEST
        inserted_data = save_prediction(
            access_token=access_token,
            user_id=user_id,
            news_text=news,
            prediction=result["prediction"],
            confidence=result["confidence"]
        )

        if not inserted_data:
            raise Exception("Prediction was not returned after insert.")

        saved_prediction_id = inserted_data[0]["id"]

        print("[PASS] Prediction saved to database")

        # 4. HISTORY RETRIEVAL TEST
        history = get_prediction_history(
            access_token=access_token
        )

        matching_record = next(
            (
                item for item in history
                if item["id"] == saved_prediction_id
            ),
            None
        )

        if matching_record is None:
            raise Exception("Saved prediction not found in history.")

        print("[PASS] Prediction history retrieved")

        # 5. ANALYTICS TEST
        analytics = calculate_analytics(history)

        print("[PASS] Analytics calculated")
        print("Total predictions:", analytics["total_predictions"])
        print("REAL:", analytics["real_predictions"])
        print("FAKE:", analytics["fake_predictions"])

        # 6. DELETE TEST RECORD
        deleted_data = delete_prediction(
            access_token=access_token,
            prediction_id=saved_prediction_id
        )

        if not deleted_data:
            raise Exception("Test prediction was not deleted.")

        print("[PASS] Test prediction deleted")

        print("\n===== ALL BACKEND TESTS PASSED =====")

    except Exception as e:

        print("\n[FAILED]", type(e).__name__, str(e))

        # Clean up test record if it was inserted
        if access_token and saved_prediction_id:
            try:
                delete_prediction(
                    access_token,
                    saved_prediction_id
                )
                print("Test record cleanup attempted.")
            except Exception as cleanup_error:
                print(
                    "Cleanup error:",
                    type(cleanup_error).__name__
                )

    finally:

        if access_token and refresh_token:
            try:
                logout_user(access_token, refresh_token)
                print("[INFO] Test session logged out")
            except Exception as logout_error:
                print(
                    "[WARNING] Test logout issue:",
                    type(logout_error).__name__
                )


if __name__ == "__main__":
    run_backend_test()
