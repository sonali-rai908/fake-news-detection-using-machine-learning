
import streamlit as st
from pathlib import Path

from utils.prediction_service import predict_news
from utils.database import save_prediction


# --------------------------------------------------
# LOAD GLOBAL CSS
# --------------------------------------------------

css_path = Path(__file__).resolve().parent.parent / "assets" / "style.css"

if css_path.exists():
    with open(css_path, "r", encoding="utf-8") as file:
        st.markdown(
            f"<style>{file.read()}</style>",
            unsafe_allow_html=True
        )


# --------------------------------------------------
# PAGE HEADER
# --------------------------------------------------

st.markdown("""
<div class="ns-eyebrow">AI-POWERED NEWS ANALYSIS</div>
<div class="ns-heading">🔍 Detect News</div>
<div class="ns-description">
Submit a news headline or article and let our trained
machine learning model analyse its text patterns.
</div>
""", unsafe_allow_html=True)

st.divider()


# --------------------------------------------------
# AUTHENTICATION CHECK
# --------------------------------------------------

user = st.session_state.get("user")
access_token = st.session_state.get("access_token")

if not user or not access_token:
    st.warning("Please log in to use the News Detection feature.")
    st.info("Open the Account section in the top navigation and log in.")
    st.stop()


# --------------------------------------------------
# NEWS INPUT
# --------------------------------------------------

st.markdown("### Enter News Content")

st.write(
    "Paste the headline or article you want the model to analyse."
)

with st.form("news_detection_form"):

    news_text = st.text_area(
        "News headline or article",
        placeholder="Paste your news content here...",
        height=220
    )

    detect_button = st.form_submit_button(
        "🔍 Analyse News",
        type="primary",
        use_container_width=True
    )


# --------------------------------------------------
# PREDICTION
# --------------------------------------------------

if detect_button:

    if not news_text.strip():
        st.warning("Please enter some news content first.")

    else:

        try:
            with st.spinner("Analysing news content..."):

                result = predict_news(news_text)

            prediction = result["prediction"]
            confidence = float(result["confidence"])

            st.divider()
            st.markdown("### Analysis Result")

            if prediction == "REAL":

                st.success("Prediction: REAL")

            elif prediction == "FAKE":

                st.error("Prediction: FAKE")

            else:

                st.error("Unexpected prediction received from the model.")
                st.stop()

            result_col1, result_col2 = st.columns(2)

            with result_col1:
                st.metric("Predicted Category", prediction)

            with result_col2:
                st.metric("Model Confidence", f"{confidence:.2f}%")

            st.progress(
                max(0.0, min(confidence / 100, 1.0))
            )

            st.caption(
                "Confidence represents the model's prediction score. "
                "It is not the probability that the news is factually true."
            )

            # Save prediction in Supabase
            try:

                save_prediction(
                    access_token=access_token,
                    user_id=user.id,
                    news_text=news_text,
                    prediction=prediction,
                    confidence=confidence
                )

                st.success("Your prediction has been saved to your history.")

            except Exception as save_error:

                st.warning(
                    "The prediction was completed, but it could not "
                    "be saved to your history."
                )

                st.caption(f"Database message: {save_error}")

        except Exception as error:

            st.error(
                "Something went wrong while analysing the news. "
                "Please try again."
            )

            st.caption(f"Error details: {error}")


# --------------------------------------------------
# DISCLAIMER
# --------------------------------------------------

st.markdown("""
<div class="ns-disclaimer">
    <strong>Important Disclaimer</strong>
    <p>
        This system predicts whether news text resembles patterns
        learned from its training dataset. It does not independently
        verify facts or confirm whether an event actually happened.
    </p>
    <p>
        Always cross-check important information with reliable
        news sources.
    </p>
</div>
""", unsafe_allow_html=True)


# --------------------------------------------------
# FOOTER
# --------------------------------------------------

st.markdown("""
<div class="ns-footer">
    <strong>News Suraksha</strong><br>
    Know the News. Understand the Truth.
</div>
""", unsafe_allow_html=True)
