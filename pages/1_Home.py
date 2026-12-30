
import streamlit as st



from pathlib import Path

# Load global CSS
css_path = Path(__file__).resolve().parent.parent / "assets" / "style.css"

if css_path.exists():
    with open(css_path, encoding="utf-8") as f:
        st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

# Hero Section
st.markdown("""
<div class="ns-hero">
    <div class="ns-eyebrow">🛡️ AI-POWERED NEWS ANALYSIS</div>

    <h1>Know the News.<br>Understand the Truth.</h1>

    <p>
        Stay informed in the digital world. Analyse news content
        with machine learning and discover patterns associated
        with real and fake news.
    </p>

    <div class="ns-hero-visual">
        <div class="ns-hero-icon">🛡️ 📰</div>
        <h2>News Suraksha</h2>
        <p>Smarter News Analysis. Better Awareness.</p>
    </div>
</div>
""", unsafe_allow_html=True)

# Features Section
st.markdown("""
<div class="ns-heading">What You Can Do</div>
<div class="ns-description">
Explore the tools available on News Suraksha.
</div>
""", unsafe_allow_html=True)

col1, col2, col3 = st.columns(3)

features = [
    (
        "🔍",
        "News Detection",
        "Submit a news headline or article and get an ML-based REAL or FAKE prediction."
    ),
    (
        "📊",
        "News Analytics",
        "Understand prediction patterns through meaningful charts and statistics."
    ),
    (
        "📜",
        "Prediction History",
        "Access your previous news analysis results in one place."
    )
]

for col, feature in zip([col1, col2, col3], features):
    with col:
        st.markdown(f"""
        <div class="ns-feature-card">
            <div class="ns-feature-icon">{feature[0]}</div>
            <h3>{feature[1]}</h3>
            <p>{feature[2]}</p>
        </div>
        """, unsafe_allow_html=True)

# How it works
st.markdown("""
<div class="ns-heading" style="margin-top:45px;">
    How It Works
</div>
<div class="ns-description">
Three simple steps to analyse news content.
</div>
""", unsafe_allow_html=True)

step1, step2, step3 = st.columns(3)

steps = [
    ("01", "Enter News", "Paste a news headline or article."),
    ("02", "ML Analysis", "Our trained machine learning model analyses its text patterns."),
    ("03", "View Result", "See the predicted category and confidence score.")
]

for col, step in zip([step1, step2, step3], steps):
    with col:
        st.markdown(f"""
        <div class="ns-step">
            <div class="ns-step-number">{step[0]}</div>
            <h3>{step[1]}</h3>
            <p>{step[2]}</p>
        </div>
        """, unsafe_allow_html=True)

# Disclaimer
st.markdown("""
<div class="ns-disclaimer">
    <strong>Important Disclaimer:</strong>
    News Suraksha uses machine learning patterns learned from
    its training dataset. Its predictions are not independent
    verification of factual truth. Always cross-check important
    news with reliable sources.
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
