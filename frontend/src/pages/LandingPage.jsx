
import {
  ShieldCheck,
  BrainCircuit,
  SearchCheck,
  BarChart3,
  ArrowRight,
  LockKeyhole,
  Database,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const features = [
    {
      icon: SearchCheck,
      title: "News Detection",
      description:
        "Submit a news headline or article and receive an ML-based REAL or FAKE prediction.",
    },
    {
      icon: BrainCircuit,
      title: "Machine Learning",
      description:
        "Text processing with TF-IDF and classification using Logistic Regression.",
    },
    {
      icon: BarChart3,
      title: "Analytics & History",
      description:
        "Review your previous predictions and understand your detection activity.",
    },
    {
      icon: LockKeyhole,
      title: "Private Workspace",
      description:
        "Your authenticated account provides access to your personal prediction workspace.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Submit News",
      description: "Enter a news headline or article.",
    },
    {
      number: "02",
      title: "AI Analysis",
      description: "The system cleans the text and transforms it using TF-IDF.",
    },
    {
      number: "03",
      title: "Get Prediction",
      description: "The Logistic Regression model predicts REAL or FAKE.",
    },
  ];

  return (
    <div className="landing-page">
      <header className="landing-navbar">
        <Link to="/" className="landing-brand">
          <span className="landing-brand-icon">
            <ShieldCheck size={25} />
          </span>
          <span>
            <strong>News Suraksha</strong>
            <small>AI-powered news analysis</small>
          </span>
        </Link>

        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <Link to="/about">About</Link>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/account" className="landing-login-link">
            Login
          </Link>
          <Link to="/account" className="landing-nav-button">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-content">
            <span className="landing-eyebrow">
              <span className="landing-live-dot" />
              MACHINE LEARNING BASED NEWS ANALYSIS
            </span>

            <h1>
              Don't Just Read News.
              <span> Understand It.</span>
            </h1>

            <p>
              News Suraksha is a web-based Fake News Detection and Analysis
              System that uses Natural Language Processing and Machine Learning
              to classify submitted news content as REAL or FAKE.
            </p>

            <div className="landing-hero-actions">
              <Link to="/account" className="landing-primary-button">
                Start Analysing <ArrowRight size={18} />
              </Link>

              <Link to="/about" className="landing-secondary-button">
                Explore the Project
              </Link>
            </div>

            <div className="landing-trust-note">
              <ShieldCheck size={17} />
              <span>Designed for responsible news analysis</span>
            </div>
          </div>

          <div className="landing-hero-visual">
            <div className="landing-visual-glow" />
            <div className="landing-shield-card">
              <div className="landing-shield-icon">
                <ShieldCheck size={76} strokeWidth={1.4} />
              </div>
              <span className="landing-visual-label">
                NEWS INTELLIGENCE
              </span>
              <h2>Think Before You Trust.</h2>
              <p>
                Analyse content using machine learning patterns.
              </p>
              <div className="landing-visual-status">
                <span />
                Analysis system interface
              </div>
            </div>
            <div className="landing-floating-card landing-floating-top">
              <BrainCircuit size={19} />
              <span>ML Analysis</span>
            </div>
            <div className="landing-floating-card landing-floating-bottom">
              <SearchCheck size={19} />
              <span>Text Classification</span>
            </div>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <span className="landing-section-label">WHAT THE PLATFORM OFFERS</span>
            <h2>One platform. Multiple insights.</h2>
            <p>
              Explore the main capabilities of the News Suraksha system.
            </p>
          </div>

          <div className="landing-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="landing-feature-card" key={feature.title}>
                  <div className="landing-feature-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-workflow" id="how-it-works">
          <div className="landing-section-heading">
            <span className="landing-section-label">THE ANALYSIS PROCESS</span>
            <h2>How News Suraksha works</h2>
            <p>A simple overview of the machine learning pipeline.</p>
          </div>

          <div className="landing-steps-grid">
            {steps.map((step) => (
              <article className="landing-step-card" key={step.number}>
                <span className="landing-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <div className="landing-tech-strip">
            <div>
              <Database size={21} />
              <span>Dataset-based learning</span>
            </div>
            <div>
              <Workflow size={21} />
              <span>NLP + TF-IDF</span>
            </div>
            <div>
              <BrainCircuit size={21} />
              <span>Logistic Regression</span>
            </div>
          </div>
        </section>

        <section className="landing-disclaimer">
          <ShieldCheck size={25} />
          <div>
            <h3>Responsible AI matters</h3>
            <p>
              A prediction is based on patterns learned from the training
              dataset. It is not independent fact-checking and does not prove
              whether a news report is factually true or false. Always verify
              important information using reliable sources.
            </p>
          </div>
        </section>

        <section className="landing-final-cta">
          <span className="landing-section-label">GET STARTED</span>
          <h2>Explore news with a more informed approach.</h2>
          <p>
            Sign in to access your personal News Suraksha workspace.
          </p>
          <Link to="/account" className="landing-primary-button">
            Enter News Suraksha <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <Link to="/" className="landing-footer-brand">
          <ShieldCheck size={19} /> News Suraksha
        </Link>
        <p>Machine Learning Based Fake News Detection & Analysis System</p>
        <span>© {new Date().getFullYear()} News Suraksha</span>
      </footer>
    </div>
  );
}

export default LandingPage;
