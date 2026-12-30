
import { useState } from "react";
import {
  BrainCircuit,
  Search,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  RotateCcw,
  Info,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  FileText,
} from "lucide-react";

const API_BASE_URL = "http://127.0.0.1:8000";

function ExplainableAI() {
  const [newsText, setNewsText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async (event) => {
    event.preventDefault();

    setError("");
    setResult(null);

    const trimmedText = newsText.trim();

    if (trimmedText.length < 10) {
      setError("Please enter at least 10 characters of news text.");
      return;
    }

    if (trimmedText.length > 20000) {
      setError("News text cannot exceed 20,000 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/explain`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          news_text: trimmedText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.message || "Unable to explain this prediction."
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message || "Something went wrong during explanation."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setNewsText("");
    setResult(null);
    setError("");
  };

  const prediction = String(result?.prediction || "").toUpperCase();

  const isReal = prediction === "REAL";
  const isFake = prediction === "FAKE";

  const positiveFeatures = Array.isArray(result?.positive_features)
    ? result.positive_features
    : [];

  const negativeFeatures = Array.isArray(result?.negative_features)
    ? result.negative_features
    : [];

  const renderFeatureList = (features, type) => {
    if (!features.length) {
      return (
        <p className="explain-empty-text">
          No feature information was returned.
        </p>
      );
    }

    return features.map((feature, index) => {
      const word =
        typeof feature === "string" ? feature : feature.word;

      const contribution =
        typeof feature === "object"
          ? Number(feature.contribution ?? feature.weight ?? 0)
          : 0;

      return (
        <div
          className={`explain-feature-row explain-feature-${type}`}
          key={`${word}-${index}`}
        >
          <span className="explain-feature-word">{word}</span>

          <span className="explain-feature-value">
            {contribution > 0 ? "+" : ""}
            {contribution.toFixed(4)}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="explain-page">
      <div className="explain-heading">
        <span className="section-eyebrow">MODEL TRANSPARENCY</span>
        <h1>Explainable AI</h1>
        <p>
          Understand which text features influence the model's news
          classification.
        </p>
      </div>

      <section className="explain-hero">
        <div className="explain-hero-icon">
          <BrainCircuit size={30} />
        </div>

        <div>
          <span className="explain-kicker">INSIDE THE MODEL</span>
          <h2>Understand how AI reaches a prediction.</h2>
          <p>
            Explore influential text features behind the Logistic Regression
            model's classification.
          </p>
        </div>
      </section>

      <section className="explain-input-card">
        <div className="explain-card-heading">
          <div className="explain-title-icon">
            <FileText size={21} />
          </div>

          <div>
            <h2>Analyze News Content</h2>
            <p>Enter an article to explore its model explanation.</p>
          </div>
        </div>

        <form onSubmit={handleAnalyze}>
          <label htmlFor="explain-news-input">News article</label>

          <textarea
            id="explain-news-input"
            value={newsText}
            onChange={(event) => setNewsText(event.target.value)}
            placeholder="Paste the news article you want to analyze..."
            rows={9}
            maxLength={20000}
            disabled={loading}
          />

          <div className="explain-input-footer">
            <span>{newsText.length} / 20,000 characters</span>
            <span>Minimum 10 characters</span>
          </div>

          {error && (
            <div className="explain-alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="explain-actions">
            <button
              type="submit"
              className="explain-primary-button"
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle className="explain-spinner" size={19} />
              ) : (
                <Search size={19} />
              )}

              {loading ? "Analyzing..." : "Explain Prediction"}
            </button>

            <button
              type="button"
              className="explain-reset-button"
              onClick={handleReset}
              disabled={loading}
            >
              <RotateCcw size={17} />
              Reset
            </button>
          </div>
        </form>
      </section>

      {loading && (
        <div className="explain-loading">
          <LoaderCircle className="explain-spinner" size={28} />
          <h3>Generating model explanation</h3>
          <p>Analyzing influential text features...</p>
        </div>
      )}

      {result && !loading && (
        <section className="explain-results">
          <div className="explain-results-heading">
            <div>
              <span className="explain-kicker">EXPLANATION REPORT</span>
              <h2>Prediction Breakdown</h2>
            </div>
          </div>

          <div className="explain-prediction-card">
            <div
              className={`explain-prediction-icon ${
                isReal ? "prediction-real" : "prediction-fake"
              }`}
            >
              <ShieldCheck size={29} />
            </div>

            <div className="explain-prediction-info">
              <span>MODEL PREDICTION</span>
              <h3>{prediction || "UNKNOWN"}</h3>
            </div>

            <div className="explain-confidence">
              <span>Confidence</span>
              <strong>
                {Number(result.confidence).toFixed(2)}%
              </strong>
            </div>
          </div>

          <div className="explain-feature-grid">
            <article className="explain-feature-card">
              <div className="explain-feature-heading positive">
                <TrendingUp size={21} />
                <div>
                  <h3>Positive Contribution</h3>
                  <p>Features supporting the REAL class.</p>
                </div>
              </div>

              {renderFeatureList(positiveFeatures, "positive")}
            </article>

            <article className="explain-feature-card">
              <div className="explain-feature-heading negative">
                <TrendingDown size={21} />
                <div>
                  <h3>Negative Contribution</h3>
                  <p>Features supporting the FAKE class.</p>
                </div>
              </div>

              {renderFeatureList(negativeFeatures, "negative")}
            </article>
          </div>

          <div className="explain-method-card">
            <div className="explain-method-icon">
              <Lightbulb size={22} />
            </div>

            <div>
              <h3>How to interpret this explanation</h3>
              <p>
                Feature contributions indicate how selected text features
                influence the model's classification. They do not establish
                whether a news claim is factually true or false.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="explain-disclaimer">
        <Info size={20} />
        <div>
          <h3>Responsible AI Disclaimer</h3>
          <p>
            Model explanations describe the behaviour of the trained
            classifier, not the real-world truth of an article. Confidence
            scores and influential words should not be treated as proof.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ExplainableAI;
