import { useState } from "react";
import {
  ScanSearch,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Sparkles,
  Info,
  LoaderCircle,
  Trash2,
  CheckCircle2,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const API_URL = "http://127.0.0.1:8000";

const sampleNews = [
  {
    label: "Education",
    text: "The education department announced a new scholarship programme for eligible students across the state.",
  },
  {
    label: "Technology",
    text: "Researchers have introduced a new artificial intelligence system designed to improve medical image analysis.",
  },
  {
    label: "Public News",
    text: "The government announced new public transport services to improve connectivity between nearby districts.",
  },
];

function DetectNews() {
  const [newsText, setNewsText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyse = async (event) => {
    event.preventDefault();

    const trimmedText = newsText.trim();

    if (trimmedText.length < 10) {
      setError("Please enter at least 10 characters of news text.");
      setResult(null);
      return;
    }

    if (trimmedText.length > 20000) {
      setError("News text cannot exceed 20,000 characters.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw new Error(sessionError.message);
      }

      if (!session?.access_token) {
        throw new Error("Please log in again before analysing news.");
      }

      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          news_text: trimmedText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Prediction request failed."
        );
      }

      if (!data.success) {
        throw new Error(
          data.message || "Unable to analyse this news."
        );
      }

      const rawConfidence = Number(data.confidence);

      if (!Number.isFinite(rawConfidence)) {
        throw new Error("Invalid confidence value received from backend.");
      }

      const confidence =
        rawConfidence <= 1 ? rawConfidence * 100 : rawConfidence;

      if (
        data.saved_to_history !== true ||
        !data.saved_prediction?.id
      ) {
        throw new Error(
          "Prediction completed, but its database record was not returned. Please check the backend."
        );
      }

      setResult({
        ...data.saved_prediction,
        prediction: data.prediction,
        confidence,
        news_text: data.saved_prediction.news_text || trimmedText,
        saved_to_history: true,
      });

    } catch (err) {
      console.error("News analysis error:", err);
      setError(err.message || "Something went wrong. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setNewsText("");
    setResult(null);
    setError("");
  };

  const predictionIsReal = result?.prediction === "REAL";

  return (
    <div className="detect-page">
      <section className="detect-heading">
        <div>
          <span className="section-eyebrow">
            <ShieldCheck size={15} />
            NEWS VERIFICATION WORKSPACE
          </span>

          <h1>News Scanner</h1>

          <p>
            Analyse a news headline or article using the machine
            learning classification model and review its prediction.
          </p>
        </div>

        <div className="detect-heading-icon">
          <ScanSearch size={34} />
        </div>
      </section>

      <div className="scanner-layout">
        <main className="scanner-main">
          <section className="scanner-card">
            <div className="scanner-card-heading">
              <div className="scanner-card-icon">
                <FileText size={22} />
              </div>

              <div>
                <h2>Enter News Content</h2>
                <p>
                  Paste the headline or complete news article below.
                </p>
              </div>
            </div>

            <form onSubmit={handleAnalyse}>
              <label className="input-label" htmlFor="news-content">
                News headline or article
              </label>

              <textarea
                id="news-content"
                value={newsText}
                onChange={(event) => {
                  setNewsText(event.target.value);
                  if (error) setError("");
                }}
                placeholder="Paste your news headline or article here..."
                disabled={loading}
                maxLength={20000}
              />

              <div className="input-footer">
                <span>Minimum 10 characters</span>
                <span>
                  {newsText.length.toLocaleString()} / 20,000
                </span>
              </div>

              {error && (
                <div className="scanner-error" role="alert">
                  <AlertTriangle size={17} />
                  <span>{error}</span>
                </div>
              )}

              <div className="scanner-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={handleClear}
                  disabled={loading || (!newsText && !result && !error)}
                >
                  <Trash2 size={16} />
                  Clear
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={loading || newsText.trim().length < 10}
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="loading-spinner"
                      />
                      Analysing...
                    </>
                  ) : (
                    <>
                      <ScanSearch size={17} />
                      Analyse News
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          <section className="scanner-card">
            <div className="scanner-card-heading">
              <div className="scanner-card-icon">
                <Sparkles size={21} />
              </div>

              <div>
                <h2>Try Sample News</h2>
                <p>
                  Select an example to understand how the scanner works.
                </p>
              </div>
            </div>

            <div className="scanner-actions">
              {sampleNews.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  className="secondary-button"
                  disabled={loading}
                  onClick={() => {
                    setNewsText(sample.text);
                    setError("");
                    setResult(null);
                  }}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </section>

          {result && (
            <section
              className={`prediction-result ${
                predictionIsReal ? "result-real" : "result-fake"
              }`}
            >
              <div className="result-heading">
                <div className="result-status-icon">
                  {predictionIsReal ? (
                    <CheckCircle2 size={24} />
                  ) : (
                    <AlertTriangle size={24} />
                  )}
                </div>

                <div>
                  <span className="section-eyebrow">
                    ANALYSIS COMPLETED
                  </span>
                  <h2>Prediction Result</h2>
                </div>
              </div>

              <div className="prediction-label">
                <span>MODEL CLASSIFICATION</span>
                <strong>{result.prediction}</strong>
              </div>

              <div className="confidence-section">
                <div className="confidence-heading">
                  <span>Model Confidence</span>
                  <strong>{result.confidence.toFixed(2)}%</strong>
                </div>

                <div className="confidence-track">
                  <div
                    className="confidence-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, result.confidence)
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="result-information">
                <CheckCircle2 size={18} />
                <p>
                  This prediction has been saved successfully to your
                  prediction history.
                </p>
              </div>

              <p className="scanner-disclaimer">
                <Info size={17} />
                This is a machine learning classification based on
                dataset patterns. It does not independently verify
                whether the news is factually true.
              </p>
            </section>
          )}
        </main>

        <aside className="scanner-sidebar">
          <section className="scanner-info-card">
            <div className="info-card-icon">
              <ShieldCheck size={22} />
            </div>

            <h3>How Analysis Works</h3>

            <div className="scanner-info-step">
              <span>01</span>
              <p>
                <strong>Input News</strong>
                <br />
                Submit a headline or article.
              </p>
            </div>

            <div className="scanner-info-step">
              <span>02</span>
              <p>
                <strong>NLP Processing</strong>
                <br />
                Text is cleaned and transformed into TF-IDF features.
              </p>
            </div>

            <div className="scanner-info-step">
              <span>03</span>
              <p>
                <strong>ML Prediction</strong>
                <br />
                The model classifies the text as REAL or FAKE.
              </p>
            </div>
          </section>

          <section className="scanner-tip-card">
            <Sparkles size={21} />
            <h3>For Better Context</h3>
            <p>
              When available, analyse the complete article rather than
              relying only on a short headline.
            </p>
          </section>
        </aside>
      </div>

      <div className="scanner-disclaimer">
        <Info size={18} />
        <p>
          News Suraksha provides machine learning predictions. A REAL
          or FAKE label is not independent fact-checking and should
          not be treated as proof of factual accuracy.
        </p>
      </div>
    </div>
  );
}

export default DetectNews;