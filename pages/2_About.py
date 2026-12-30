
import streamlit as st
from pathlib import Path

# Load global CSS
css_path = Path(__file__).resolve().parent.parent / "assets" / "style.css"

if css_path.exists():
    with open(css_path, "r", encoding="utf-8") as file:
        st.markdown(
            f"<style>{file.read()}</style>",
            unsafe_allow_html=True
        )


# Page Header
st.markdown("""
<div class="ns-eyebrow">ABOUT OUR PROJECT</div>
<div class="ns-heading">About News Suraksha</div>
<div class="ns-description">
An AI-powered platform designed to analyse news content
and identify patterns associated with misinformation.
</div>
""", unsafe_allow_html=True)

st.markdown("---")


# Introduction
st.markdown("""
<div class="ns-card">
    <h2>🛡️ Who We Are</h2>
    <p>
        News Suraksha is an AI-powered Fake News Detection and
        Analysis Platform developed using Machine Learning and
        Natural Language Processing.
    </p>
    <p>
        The platform analyses the textual content of news articles
        and predicts whether the content is associated with
        REAL or FAKE news patterns learned from its training dataset.
    </p>
</div>
""", unsafe_allow_html=True)


# Problem and Objective
st.markdown("""
<div class="ns-heading">Why News Suraksha?</div>
""", unsafe_allow_html=True)

col1, col2 = st.columns(2)

with col1:
    st.markdown("""
    <div class="ns-feature-card">
        <div class="ns-feature-icon">⚠️</div>
        <h3>The Problem</h3>
        <p>
            Misinformation can spread rapidly through digital
            platforms. Readers may find it difficult to distinguish
            reliable news from misleading content.
        </p>
    </div>
    """, unsafe_allow_html=True)

with col2:
    st.markdown("""
    <div class="ns-feature-card">
        <div class="ns-feature-icon">🎯</div>
        <h3>Our Objective</h3>
        <p>
            To develop a machine learning-based system that analyses
            news text, provides a prediction and helps users become
            more aware of possible misinformation.
        </p>
    </div>
    """, unsafe_allow_html=True)


# Technology Stack
st.markdown("""
<div class="ns-heading" style="margin-top:40px;">
    Technology Behind the Platform
</div>
<div class="ns-description">
    Tools and technologies used to develop News Suraksha.
</div>
""", unsafe_allow_html=True)

tech_data = [
    ("🐍", "Python", "Core programming language"),
    ("🧠", "Scikit-learn", "Machine learning algorithms"),
    ("📝", "TF-IDF & NLP", "Text preprocessing and feature extraction"),
    ("📊", "Pandas & NumPy", "Data processing and numerical operations"),
    ("🌐", "Streamlit", "Interactive web application"),
    ("🗄️", "Supabase", "Authentication and database services"),
    ("📈", "Plotly", "Interactive data visualisation"),
    ("📦", "Joblib", "Saving and loading trained ML models")
]

columns = st.columns(4)

for index, item in enumerate(tech_data):
    with columns[index % 4]:
        st.markdown(f"""
        <div class="ns-feature-card">
            <div class="ns-feature-icon">{item[0]}</div>
            <h3>{item[1]}</h3>
            <p>{item[2]}</p>
        </div>
        """, unsafe_allow_html=True)


# Machine Learning Models
st.markdown("""
<div class="ns-heading" style="margin-top:40px;">
    Machine Learning Models
</div>
""", unsafe_allow_html=True)

model_col1, model_col2 = st.columns(2)

with model_col1:
    st.markdown("""
    <div class="ns-feature-card">
        <div class="ns-feature-icon">📘</div>
        <h3>Logistic Regression</h3>
        <p>
            A supervised machine learning classification algorithm
            used as the final selected model for news prediction.
        </p>
    </div>
    """, unsafe_allow_html=True)

with model_col2:
    st.markdown("""
    <div class="ns-feature-card">
        <div class="ns-feature-icon">📗</div>
        <h3>Multinomial Naive Bayes</h3>
        <p>
            A probabilistic classification algorithm used for
            comparison and evaluation against Logistic Regression.
        </p>
    </div>
    """, unsafe_allow_html=True)


# Model Performance
st.markdown("""
<div class="ns-heading" style="margin-top:40px;">
    Model Evaluation
</div>
<div class="ns-description">
    Logistic Regression performance on the held-out test dataset.
</div>
""", unsafe_allow_html=True)

metric1, metric2, metric3, metric4 = st.columns(4)

metric1.metric("Accuracy", "98.96%")
metric2.metric("Precision", "98.69%")
metric3.metric("Recall", "99.41%")
metric4.metric("F1 Score", "99.05%")

st.caption(
    "These results reflect evaluation on the project's test dataset. "
    "They do not guarantee the same performance on all real-world news."
)


# Working Process
st.markdown("""
<div class="ns-heading" style="margin-top:40px;">
    How the System Works
</div>
""", unsafe_allow_html=True)

steps = [
    ("01", "News Input", "User enters a news headline or article."),
    ("02", "Text Processing", "The input text is cleaned and prepared."),
    ("03", "Feature Extraction", "TF-IDF converts text into numerical features."),
    ("04", "ML Prediction", "The trained model predicts REAL or FAKE."),
    ("05", "Result & Analysis", "The prediction and confidence are displayed.")
]

for number, heading, description in steps:
    st.markdown(f"""
    <div class="ns-step">
        <div class="ns-step-number">{number}</div>
        <h3>{heading}</h3>
        <p>{description}</p>
    </div>
    """, unsafe_allow_html=True)


# Limitations
st.markdown("""
<div class="ns-disclaimer">
    <strong>Important: Understanding the Limitations</strong>
    <p>
        News Suraksha identifies text patterns learned from its
        training dataset. It does not independently verify news
        against trusted sources or establish whether an event
        actually happened.
    </p>
    <p>
        Predictions may be incorrect, especially for unfamiliar
        topics, changing events or text outside the training
        dataset's patterns. Always verify important information
        through reliable news sources.
    </p>
</div>
""", unsafe_allow_html=True)


# Footer
st.markdown("""
<div class="ns-footer">
    <strong>News Suraksha</strong><br>
    Know the News. Understand the Truth.<br><br>
    AI-Powered Fake News Detection & Analysis Platform
</div>
""", unsafe_allow_html=True)
