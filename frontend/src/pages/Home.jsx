
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ShieldCheck,
  ScanSearch,
  BrainCircuit,
  ChartNoAxesCombined,
  FileSearch,
  LockKeyhole,
  Sparkles,
  CheckCircle2,
  Activity,
  ArrowRight,
  Newspaper,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: ScanSearch,
      title: "AI News Detection",
      description:
        "Analyse news content using our machine learning classification model.",
      link: "/detect",
      linkText: "Scan news",
    },
    {
      icon: FileSearch,
      title: "Prediction History",
      description:
        "Access your previously analysed news and review prediction records.",
      link: "/history",
      linkText: "View history",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Analytics Dashboard",
      description:
        "Understand prediction patterns through organised analytics.",
      link: "/analytics",
      linkText: "Explore analytics",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Submit News",
      description:
        "Enter the news headline or article text you want to analyse.",
    },
    {
      number: "02",
      title: "AI Analysis",
      description:
        "TF-IDF converts text into numerical features for the trained classifier.",
    },
    {
      number: "03",
      title: "Get Prediction",
      description:
        "The Logistic Regression model returns a REAL or FAKE prediction with confidence.",
    },
  ];

  return (
    <div className="home-page">

      {/* Welcome Section */}
      <section className="home-hero">

        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={15} />
            AI-POWERED NEWS INTELLIGENCE
          </div>

          <h1>
            Don't Just Read News.
            <br />
            <span>Understand It.</span>
          </h1>

          <p className="hero-description">
            In a world full of information, knowing what to trust
            matters. Use machine learning to analyse news content
            and make more informed decisions.
          </p>

          <div className="hero-actions">
            <Link to="/detect" className="primary-button">
              <ScanSearch size={18} />
              Analyse News
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/about" className="secondary-button">
              Explore Platform
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hero-trust-note">
            <ShieldCheck size={17} />
            <span>Machine learning based news classification</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="visual-glow"></div>

          <div className="hero-shield">
            <ShieldCheck size={78} strokeWidth={1.2} />
          </div>

          <div className="floating-card floating-card-top">
            <Activity size={17} />
            <span>Intelligent Analysis</span>
          </div>

          <div className="floating-card floating-card-bottom">
            <CheckCircle2 size={17} />
            <span>ML Classification</span>
          </div>

          <div className="visual-caption">
            <span>NEWS SURAKSHA</span>
            <small>Technology for informed reading</small>
          </div>
        </div>

      </section>

      {/* Platform Introduction */}
      <section className="home-intro">
        <div>
          <span className="section-eyebrow">YOUR NEWS INTELLIGENCE SPACE</span>

          <h2>
            Explore the platform
          </h2>

          <p>
            Everything you need to analyse news and review your
            prediction activity in one place.
          </p>
        </div>

        <div className="intro-mark">
          <Newspaper size={30} />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="feature-grid">

        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">
                <Icon size={23} />
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <Link to={feature.link} className="feature-link">
                {feature.linkText}
                <ArrowUpRight size={16} />
              </Link>
            </article>
          );
        })}

      </section>

      {/* Model Information */}
      <section className="model-section">

        <div className="model-info">
          <span className="section-eyebrow">OUR TECHNOLOGY</span>

          <h2>
            Intelligence backed by
            <span> machine learning.</span>
          </h2>

          <p>
            News Suraksha uses Natural Language Processing and
            machine learning techniques to classify news content.
          </p>

          <div className="technology-tags">
            <span>Python</span>
            <span>TF-IDF</span>
            <span>Logistic Regression</span>
            <span>Scikit-learn</span>
          </div>
        </div>

        <div className="model-performance-card">

          <div className="performance-heading">
            <div className="performance-icon">
              <BrainCircuit size={21} />
            </div>

            <div>
              <h3>Model Evaluation</h3>
              <p>Logistic Regression</p>
            </div>
          </div>

          <div className="performance-value">
            <strong>98.96%</strong>
            <span>Test Accuracy</span>
          </div>

          <div className="performance-divider"></div>

          <div className="performance-details">
            <div>
              <span>Precision</span>
              <strong>98.69%</strong>
            </div>

            <div>
              <span>Recall</span>
              <strong>99.41%</strong>
            </div>

            <div>
              <span>F1 Score</span>
              <strong>99.05%</strong>
            </div>
          </div>

          <p className="performance-note">
            Results reported in the project's model evaluation
            notebook on the test dataset.
          </p>

        </div>

      </section>

      {/* How It Works */}
      <section className="how-section">

        <div className="section-heading">
          <span className="section-eyebrow">SIMPLE PROCESS</span>
          <h2>How News Suraksha works</h2>
          <p>Three steps from news input to model prediction.</p>
        </div>

        <div className="steps-grid">

          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}

        </div>

      </section>

      {/* Disclaimer */}
      <section className="home-disclaimer">
        <div className="disclaimer-icon">
          <LockKeyhole size={21} />
        </div>

        <div>
          <h3>Use AI predictions responsibly</h3>

          <p>
            A REAL or FAKE classification is a machine learning
            prediction, not proof of factual accuracy. Always
            verify important information through reliable sources.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="home-cta">
        <div>
          <h2>Ready to analyse a news story?</h2>
          <p>Start with your first news analysis.</p>
        </div>

        <Link to="/detect" className="primary-button">
          Start Analysing
          <ArrowRight size={17} />
        </Link>
      </section>

    </div>
  );
}

export default Home;
