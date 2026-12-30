
import streamlit as st
from pathlib import Path

from utils.database import get_prediction_history, delete_prediction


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
<div class="ns-eyebrow">YOUR ACTIVITY</div>
<div class="ns-heading">📜 Prediction History</div>
<div class="ns-description">
View and manage your previous news analysis results.
</div>
""", unsafe_allow_html=True)

st.divider()


# --------------------------------------------------
# AUTHENTICATION CHECK
# --------------------------------------------------

user = st.session_state.get("user")
access_token = st.session_state.get("access_token")

if not user or not access_token:
    st.warning("Please log in to view your prediction history.")
    st.info("Open Account from the top navigation to log in.")
    st.stop()


# --------------------------------------------------
# FETCH HISTORY
# --------------------------------------------------

st.markdown("### Your Previous Predictions")

try:
    history = get_prediction_history(access_token)

    if not history:
        st.info(
            "No prediction history found. "
            "Analyse some news to see your results here."
        )
        st.stop()

    st.caption(f"Total saved predictions: {len(history)}")

except Exception as error:
    st.error("Unable to load your prediction history.")
    st.caption(f"Error details: {error}")
    st.stop()


# --------------------------------------------------
# DISPLAY HISTORY
# --------------------------------------------------

for index, record in enumerate(history):

    prediction_id = record.get("id")
    news_text = record.get("news_text", "No news content available.")
    prediction = record.get("prediction", "Unknown")
    confidence = record.get("confidence", 0)
    created_at = record.get("created_at", "Date unavailable")

    with st.container(border=True):

        col1, col2 = st.columns([4, 1])

        with col1:
            st.markdown(f"**Prediction #{index + 1}**")

        with col2:
            if prediction == "REAL":
                st.success("REAL")
            elif prediction == "FAKE":
                st.error("FAKE")
            else:
                st.warning(str(prediction))

        st.write(news_text)

        info_col1, info_col2 = st.columns(2)

        with info_col1:
            st.metric(
                "Model Confidence",
                f"{float(confidence):.2f}%"
            )

        with info_col2:
            st.caption("Date & Time")
            st.write(str(created_at))

        st.progress(
            max(0.0, min(float(confidence) / 100, 1.0))
        )

        if prediction_id is not None:

            if st.button(
                "🗑️ Delete this record",
                key=f"delete_{prediction_id}"
            ):

                try:
                    delete_prediction(
                        access_token=access_token,
                        prediction_id=prediction_id
                    )

                    st.success("Prediction record deleted.")
                    st.rerun()

                except Exception as error:
                    st.error("Unable to delete this record.")
                    st.caption(f"Error details: {error}")

        else:
            st.warning(
                "Record ID is unavailable, so deletion is disabled."
            )


# --------------------------------------------------
# DISCLAIMER
# --------------------------------------------------

st.markdown("""
<div class="ns-disclaimer">
    <strong>Note:</strong>
    Prediction history contains model-generated classifications.
    These results are not independent verification of factual truth.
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
