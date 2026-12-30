
import streamlit as st
import pandas as pd
import plotly.express as px
from pathlib import Path

from utils.database import get_prediction_history
from utils.analytics import calculate_analytics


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
<div class="ns-eyebrow">INSIGHTS & STATISTICS</div>
<div class="ns-heading">📊 News Analytics</div>
<div class="ns-description">
Understand your news analysis activity through interactive
charts and meaningful statistics.
</div>
""", unsafe_allow_html=True)

st.divider()


# --------------------------------------------------
# AUTHENTICATION CHECK
# --------------------------------------------------

user = st.session_state.get("user")
access_token = st.session_state.get("access_token")

if not user or not access_token:
    st.warning("Please log in to access your analytics.")
    st.info("Open Account from the top navigation to log in.")
    st.stop()


# --------------------------------------------------
# FETCH ACTUAL DATABASE HISTORY
# --------------------------------------------------

try:
    history = get_prediction_history(access_token)

except Exception as error:
    st.error("Unable to load analytics data.")
    st.caption(f"Error details: {error}")
    st.stop()


if not history:
    st.info(
        "No analytics data available yet. "
        "Analyse some news to generate your statistics."
    )
    st.stop()


# --------------------------------------------------
# CALCULATE ANALYTICS
# --------------------------------------------------

try:
    analytics = calculate_analytics(history)

except Exception as error:
    st.error("Unable to calculate analytics.")
    st.caption(f"Error details: {error}")
    st.stop()


# --------------------------------------------------
# KEY METRICS
# --------------------------------------------------

st.markdown("### Overview")

col1, col2, col3 = st.columns(3)

col1.metric(
    "Total Predictions",
    analytics["total_predictions"]
)

col2.metric(
    "REAL Predictions",
    analytics["real_predictions"]
)

col3.metric(
    "FAKE Predictions",
    analytics["fake_predictions"]
)

col4, col5 = st.columns(2)

col4.metric(
    "REAL Percentage",
    f'{analytics["real_percentage"]:.2f}%'
)

col5.metric(
    "FAKE Percentage",
    f'{analytics["fake_percentage"]:.2f}%'
)

st.divider()


# --------------------------------------------------
# PREPARE DATA FOR CHARTS
# --------------------------------------------------

df = pd.DataFrame(history)

required_columns = {"prediction", "confidence"}

if not required_columns.issubset(df.columns):
    st.error("Required prediction data is missing from the database.")
    st.stop()


# --------------------------------------------------
# REAL VS FAKE PIE CHART
# --------------------------------------------------

st.markdown("### Prediction Distribution")

distribution = pd.DataFrame({
    "Category": ["REAL", "FAKE"],
    "Count": [
        analytics["real_predictions"],
        analytics["fake_predictions"]
    ]
})

pie_col, confidence_col = st.columns(2)

with pie_col:

    fig_pie = px.pie(
        distribution,
        names="Category",
        values="Count",
        hole=0.55,
        title="REAL vs FAKE Predictions"
    )

    fig_pie.update_traces(
        textposition="inside",
        textinfo="percent+label"
    )

    fig_pie.update_layout(
        height=350,
        margin=dict(t=60, b=20, l=20, r=20),
        showlegend=True
    )

    st.plotly_chart(
        fig_pie,
        use_container_width=True
    )


# --------------------------------------------------
# CONFIDENCE CHART
# --------------------------------------------------

with confidence_col:

    average_confidence = analytics["average_confidence"]

    fig_confidence = px.bar(
        x=["Average Confidence"],
        y=[average_confidence],
        labels={
            "x": "Metric",
            "y": "Confidence (%)"
        },
        title="Average Model Confidence",
        range_y=[0, 100]
    )

    fig_confidence.update_layout(
        height=350,
        margin=dict(t=60, b=20, l=20, r=20)
    )

    st.plotly_chart(
        fig_confidence,
        use_container_width=True
    )

st.caption(
    "Model confidence is a prediction score, not a measure "
    "of factual accuracy."
)

st.divider()


# --------------------------------------------------
# PREDICTION ACTIVITY
# --------------------------------------------------

st.markdown("### Prediction Activity")

if "created_at" in df.columns:

    activity_df = df.copy()

    activity_df["created_at"] = pd.to_datetime(
        activity_df["created_at"],
        errors="coerce",
        utc=True
    )

    activity_df = activity_df.dropna(subset=["created_at"])

    if not activity_df.empty:

        activity_df["Date"] = (
            activity_df["created_at"]
            .dt.tz_convert("Asia/Kolkata")
            .dt.date
        )

        daily_activity = (
            activity_df.groupby("Date")
            .size()
            .reset_index(name="Predictions")
        )

        fig_activity = px.bar(
            daily_activity,
            x="Date",
            y="Predictions",
            title="Number of Predictions Per Day",
            labels={"Date": "Date"}
        )

        fig_activity.update_layout(
            height=380,
            margin=dict(t=60, b=30, l=20, r=20)
        )

        st.plotly_chart(
            fig_activity,
            use_container_width=True
        )

    else:
        st.info("No valid date information is available for the activity chart.")

else:
    st.info("Date information is not available in prediction history.")


# --------------------------------------------------
# ANALYTICS SUMMARY
# --------------------------------------------------

st.divider()

st.markdown("### Analytics Summary")

st.write(
    f"""
    - Total news analyses performed: **{analytics["total_predictions"]}**
    - REAL predictions: **{analytics["real_predictions"]}**
    - FAKE predictions: **{analytics["fake_predictions"]}**
    - Average model confidence: **{analytics["average_confidence"]:.2f}%**
    """
)


# --------------------------------------------------
# DISCLAIMER
# --------------------------------------------------

st.markdown("""
<div class="ns-disclaimer">
    <strong>Important Note</strong>
    <p>
        These charts represent the predictions generated by the
        machine learning model. They do not represent the actual
        proportion of true and false news in the real world.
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
