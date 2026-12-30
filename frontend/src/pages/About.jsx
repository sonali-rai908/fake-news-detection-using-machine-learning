
import {
  ShieldCheck,
  BrainCircuit,
  Database,
  Code2,
  Workflow,
  SearchCheck,
  BarChart3,
  LockKeyhole,
  Cpu,
  FileText,
  ArrowRight,
  Sparkles,
  Home,
  Layers3,
  ScanSearch,
  ChartNoAxesCombined,
  CheckCircle2,
  Activity,
} from "lucide-react";

import { Link } from "react-router-dom";

function About() {
  const technologies = [
    {
      icon: Code2,
      name: "Python",
      category: "Programming Language",
      description:
        "Powers the machine learning pipeline and backend application logic.",
    },
    {
      icon: BrainCircuit,
      name: "Scikit-learn",
      category: "Machine Learning",
      description:
        "Provides tools to train, evaluate and use the classification model.",
    },
    {
      icon: Workflow,
      name: "TF-IDF",
      category: "Text Processing",
      description:
        "Transforms cleaned news text into numerical features for the model.",
    },
    {
      icon: Cpu,
      name: "Logistic Regression",
      category: "Classification Model",
      description:
        "The selected model for classifying news into REAL and FAKE categories.",
    },
    {
      icon: Database,
      name: "Supabase",
      category: "Backend Services",
      description:
        "Supports user authentication and secure prediction history storage.",
    },
    {
      icon: Layers3,
      name: "React",
      category: "Frontend Framework",
      description:
        "Builds the interactive interface and different application pages.",
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "News Input",
      description:
        "The user submits a news headline or article through the News Scanner.",
      icon: FileText,
    },
    {
      number: "02",
      title: "Text Preprocessing",
      description:
        "The submitted content is cleaned and prepared for machine learning analysis.",
      icon: SearchCheck,
    },
    {
      number: "03",
      title: "Feature Extraction",
      description:
        "TF-IDF converts the processed text into numerical features.",
      icon: Workflow,
    },
    {
      number: "04",
      title: "Model Classification",
      description:
        "Logistic Regression analyses the extracted features and predicts a class.",
      icon: BrainCircuit,
    },
    {
      number: "05",
      title: "Prediction Result",
      description:
        "The application displays the predicted label and confidence score.",
      icon: BarChart3,
    },
  ];

  const metrics = [
    {
      label: "Test Accuracy",
      value: "98.96%",
      icon: ChartNoAxesCombined,
      featured: true,
    },
    {
      label: "Precision",
      value: "98.69%",
      icon: CheckCircle2,
    },
    {
      label: "Recall",
      value: "99.41%",
      icon: Activity,
    },
    {
      label: "F1 Score",
      value: "99.05%",
      icon: BarChart3,
    },
  ];

  return (
    <main className="about-v2">

      {/* Top Navigation */}
      <div className="about-v2-topbar">
        <div className="about-v2-brand">
          <div className="about-v2-brand-icon">
            <ShieldCheck size={23} />
          </div>

          <div>
            <strong>News Suraksha</strong>
            <span>About the platform</span>
          </div>
        </div>

        <div className="about-v2-nav-actions">
          <Link to="/welcome" className="about-v2-home-link">
            <Home size={16} />
            Back to Home
          </Link>

          <Link to="/detect" className="about-v2-nav-primary">
            Open Scanner
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="about-v2-hero">

        <div className="about-v2-hero-content">
          <span className="about-v2-eyebrow">
            <Sparkles size={15} />
            ABOUT NEWS SURAKSHA
          </span>

          <h1>
            Bringing clarity to
            <span> the news landscape.</span>
          </h1>

          <p>
            An AI-powered academic project exploring how machine
            learning and Natural Language Processing can help
            classify news content and make information analysis
            more accessible.
          </p>

          <div className="about-v2-hero-actions">
            <Link to="/detect" className="about-v2-primary-button">
              <ScanSearch size={17} />
              Try News Scanner
              <ArrowRight size={16} />
            </Link>

            <Link to="/welcome" className="about-v2-secondary-button">
              <Home size={16} />
              Go to Home
            </Link>
          </div>

          <div className="about-v2-hero-note">
            <ShieldCheck size={16} />
            <span>Technology for more informed reading</span>
          </div>
        </div>

        <div className="about-v2-hero-visual">
          <div className="about-v2-orbit about-v2-orbit-one" />
          <div className="about-v2-orbit about-v2-orbit-two" />

          <div className="about-v2-logo">
            <div className="about-v2-logo-inner">
              <ShieldCheck size={76} strokeWidth={1.35} />
            </div>
          </div>

          <div className="about-v2-logo-caption">
            <span>NEWS</span>
            <strong>SURAKSHA</strong>
            <small>INFORM • ANALYSE • UNDERSTAND</small>
          </div>

          <div className="about-v2-floating-card">
            <CheckCircle2 size={18} />
            <span>Machine Learning Based Analysis</span>
          </div>
        </div>

      </section>

      {/* Mission */}
      <section className="about-v2-section">

        <div className="about-v2-section-heading">
          <span className="about-v2-eyebrow">OUR PURPOSE</span>
          <h2>Why News Suraksha?</h2>
          <p>
            Understanding information is important in a world
            where news travels quickly.
          </p>
        </div>

        <div className="about-v2-mission-card">

          <div className="about-v2-mission-icon">
            <ShieldCheck size={32} />
          </div>

          <div className="about-v2-mission-copy">
            <span className="about-v2-card-label">PROJECT MISSION</span>

            <h3>Making news analysis more accessible</h3>

            <p>
              Online information spreads rapidly, and misleading
              content can make it difficult to judge what to trust.
              News Suraksha explores how Natural Language Processing
              and machine learning can assist in classifying news content.
            </p>

            <p>
              The platform provides an interface where users can
              submit news text, receive a model-generated prediction,
              understand the result and review their previous analyses.
            </p>

            <div className="about-v2-mission-points">
              <span>
                <CheckCircle2 size={16} />
                Text-based news analysis
              </span>

              <span>
                <CheckCircle2 size={16} />
                Prediction confidence
              </span>

              <span>
                <CheckCircle2 size={16} />
                Saved analysis history
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Workflow */}
      <section className="about-v2-section">

        <div className="about-v2-section-heading">
          <span className="about-v2-eyebrow">BEHIND THE ANALYSIS</span>
          <h2>How the technology works</h2>
          <p>
            The news classification pipeline follows five
            connected stages.
          </p>
        </div>

        <div className="about-v2-workflow-grid">

          {workflow.map((step) => {
            const Icon = step.icon;

            return (
              <article className="about-v2-workflow-card" key={step.number}>

                <div className="about-v2-workflow-top">
                  <span className="about-v2-step-number">
                    {step.number}
                  </span>

                  <div className="about-v2-workflow-icon">
                    <Icon size={23} />
                  </div>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className="about-v2-step-line" />
              </article>
            );
          })}

        </div>
      </section>

      {/* Technology */}
      <section className="about-v2-section">

        <div className="about-v2-section-heading">
          <span className="about-v2-eyebrow">TECHNOLOGY STACK</span>
          <h2>Built with modern technologies</h2>
          <p>
            The frameworks, libraries and tools used to develop
            the News Suraksha application.
          </p>
        </div>

        <div className="about-v2-tech-grid">

          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <article className="about-v2-tech-card" key={tech.name}>

                <div className="about-v2-tech-icon">
                  <Icon size={24} />
                </div>

                <div className="about-v2-tech-content">
                  <span>{tech.category}</span>
                  <h3>{tech.name}</h3>
                  <p>{tech.description}</p>
                </div>

                <div className="about-v2-tech-arrow">
                  <ArrowRight size={17} />
                </div>

              </article>
            );
          })}

        </div>
      </section>

      {/* Model Evaluation */}
      <section className="about-v2-section">

        <div className="about-v2-results-panel">

          <div className="about-v2-section-heading">
            <span className="about-v2-eyebrow">MODEL EVALUATION</span>
            <h2>Performance on the test dataset</h2>
            <p>
              Logistic Regression was selected as the final
              classification model based on the evaluation
              results recorded in the project notebook.
            </p>
          </div>

          <div className="about-v2-metrics-grid">

            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <article
                  className={`about-v2-metric-card ${
                    metric.featured ? "featured" : ""
                  }`}
                  key={metric.label}
                >
                  <div className="about-v2-metric-icon">
                    <Icon size={21} />
                  </div>

                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>

                  {metric.featured && (
                    <small>Logistic Regression</small>
                  )}
                </article>
              );
            })}

          </div>

          <div className="about-v2-results-note">
            <LockKeyhole size={17} />
            <p>
              These metrics describe performance on the evaluation
              dataset. They do not guarantee the correctness of
              predictions on new or real-world news.
            </p>
          </div>

        </div>
      </section>

      {/* Responsible AI */}
      <section className="about-v2-responsible">

        <div className="about-v2-responsible-icon">
          <LockKeyhole size={27} />
        </div>

        <div className="about-v2-responsible-content">
          <span className="about-v2-eyebrow">RESPONSIBLE AI</span>

          <h2>Prediction is not verification.</h2>

          <p>
            News Suraksha classifies text based on patterns learned
            from its training dataset. A REAL prediction does not
            independently prove that a story is true, and a FAKE
            prediction does not replace proper fact-checking.
            Always consult reliable sources before accepting
            important claims.
          </p>
        </div>

        <div className="about-v2-responsible-badge">
          <ShieldCheck size={35} />
          <span>Read responsibly</span>
        </div>

      </section>

      {/* Bottom CTA */}
      <section className="about-v2-cta">

        <div className="about-v2-cta-content">
          <span className="about-v2-eyebrow">GET STARTED</span>

          <h2>Explore news with a more informed approach.</h2>

          <p>
            Use News Suraksha to analyse news text and explore
            machine learning based predictions.
          </p>
        </div>

        <div className="about-v2-cta-actions">

          <Link to="/welcome" className="about-v2-secondary-button">
            <Home size={16} />
            Back to Home
          </Link>

          <Link to="/detect" className="about-v2-primary-button">
            Open News Scanner
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="about-v2-footer">
        <div className="about-v2-footer-brand">
          <ShieldCheck size={20} />
          <strong>News Suraksha</strong>
        </div>

        <p>
          A machine learning based fake news detection project.
        </p>

        <Link to="/welcome">
          Return to Home <ArrowRight size={14} />
        </Link>
      </footer>

    </main>
  );
}

export default About;