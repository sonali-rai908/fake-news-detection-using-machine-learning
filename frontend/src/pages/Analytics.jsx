
import { useEffect, useState, useCallback } from "react";
import {
  ChartNoAxesCombined,
  Activity,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  TrendingUp,
  BrainCircuit,
  BarChart3,
  PieChart,
  Info,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const API_URL = "http://127.0.0.1:8000";

function Analytics() {
  const { session, loading: authLoading } = useAuth();

  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = useCallback(async () => {
    const token = session?.access_token;

    if (!token) {
      setAnalytics(null);
      setError("Please log in to view your analytics.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/analytics`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load analytics."
        );
      }

      setAnalytics(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setAnalytics(null);
    } finally {
      setLoading(false);
    }
  }, [session?.access_token]);

  useEffect(() => {
    if (!authLoading) {
      fetchAnalytics();
    }
  }, [authLoading, fetchAnalytics]);

  if (authLoading || loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loading">
          <RefreshCw size={28} className="loading-icon" />
          <h3>Preparing analytics...</h3>
          <p>Loading your prediction statistics.</p>
        </div>
      </div>
    );
  }

  // Analytics statistics from backend
const total = Number(analytics?.total_predictions) || 0;

const real = Number(analytics?.real_count) || 0;

const fake = Number(analytics?.fake_count) || 0;

const realPercentage =
  Number(analytics?.real_percentage) || 0;

const fakePercentage =
  Number(analytics?.fake_percentage) || 0;

const averageConfidence =
  Number(analytics?.average_confidence) || 0;  

  const realWidth = total > 0 ? (real / total) * 100 : 0;
  const fakeWidth = total > 0 ? (fake / total) * 100 : 0;

  return (
    <div className="analytics-page">
      <section className="page-heading">
        <div>
          <span className="section-eyebrow">
            <ChartNoAxesCombined size={15} />
            INTELLIGENCE OVERVIEW
          </span>

          <h1>Analytics & Insights</h1>

          <p>
            Understand your news classification activity through
            meaningful statistics and visual insights.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={fetchAnalytics}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh Data
        </button>
      </section>

      {error && (
        <div className="analytics-message error">
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      <section className="analytics-summary-grid">
        <div className="analytics-summary-card">
          <div className="analytics-card-top">
            <div className="analytics-card-icon">
              <Activity size={21} />
            </div>
            <span className="analytics-card-label">TOTAL ANALYSES</span>
          </div>
          <h2>{total}</h2>
          <p>Recorded news predictions</p>
        </div>

        <div className="analytics-summary-card">
          <div className="analytics-card-top">
            <div className="analytics-card-icon real">
              <ShieldCheck size={21} />
            </div>
            <span className="analytics-card-label">PREDICTED REAL</span>
          </div>
          <h2>{real}</h2>
          <p>{realPercentage.toFixed(2)}% of total predictions</p>
        </div>

        <div className="analytics-summary-card">
          <div className="analytics-card-top">
            <div className="analytics-card-icon fake">
              <AlertTriangle size={21} />
            </div>
            <span className="analytics-card-label">PREDICTED FAKE</span>
          </div>
          <h2>{fake}</h2>
          <p>{fakePercentage.toFixed(2)}% of total predictions</p>
        </div>

        <div className="analytics-summary-card">
          <div className="analytics-card-top">
            <div className="analytics-card-icon confidence">
              <TrendingUp size={21} />
            </div>
            <span className="analytics-card-label">AVG. CONFIDENCE</span>
          </div>
          <h2>{averageConfidence.toFixed(2)}%</h2>
          <p>Average model confidence</p>
        </div>
      </section>

      <section className="analytics-charts-grid">
        <div className="analytics-panel distribution-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="section-eyebrow">CLASSIFICATION DATA</span>
              <h2>Prediction Distribution</h2>
            </div>
            <PieChart size={21} />
          </div>

          {total === 0 ? (
            <div className="analytics-no-data">
              <BarChart3 size={30} />
              <h3>No prediction data available</h3>
              <p>Analyse news to start building your statistics.</p>
            </div>
          ) : (
            <>
              <div className="distribution-bar">
                <div
                  className="distribution-real"
                  style={{ width: `${realWidth}%` }}
                />
                <div
                  className="distribution-fake"
                  style={{ width: `${fakeWidth}%` }}
                />
              </div>

              <div className="distribution-legend">
                <div className="legend-item">
                  <span className="legend-dot real-dot" />
                  <div>
                    <strong>Predicted Real</strong>
                    <span>{real} predictions</span>
                  </div>
                  <strong>{realPercentage.toFixed(1)}%</strong>
                </div>

                <div className="legend-item">
                  <span className="legend-dot fake-dot" />
                  <div>
                    <strong>Predicted Fake</strong>
                    <span>{fake} predictions</span>
                  </div>
                  <strong>{fakePercentage.toFixed(1)}%</strong>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="analytics-panel confidence-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="section-eyebrow">MODEL INSIGHT</span>
              <h2>Confidence Overview</h2>
            </div>
            <TrendingUp size={21} />
          </div>

          <div className="confidence-display">
            <div
              className="confidence-ring"
              style={{
                background: `conic-gradient(
                  var(--champagne) ${averageConfidence * 3.6}deg,
                  rgba(255,255,255,0.08) 0deg
                )`,
              }}
            >
              <div className="confidence-ring-inner">
                <strong>{averageConfidence.toFixed(1)}%</strong>
                <span>Average</span>
              </div>
            </div>
          </div>

          <p className="confidence-explanation">
            This value represents the average confidence score returned
            by the classification model for your recorded predictions.
          </p>
        </div>
      </section>

{/* Understanding Analytics */}
<section className="analytics-help-section">

  <div className="analytics-help-heading">
    <div className="analytics-help-icon">
      <BrainCircuit size={22} />
    </div>

    <div>
      <span className="section-eyebrow">
        QUICK GUIDE
      </span>

      <h2>Understanding Your Analytics</h2>

      <p>
        Learn what each statistic tells you about your
        news prediction activity.
      </p>
    </div>
  </div>

  <div className="analytics-help-grid">

    <article className="analytics-help-card">
      <span className="analytics-help-number">01</span>

      <h3>Total Analyses</h3>

      <strong>{total}</strong>

      <p>
        This shows the total number of news articles or
        headlines you have submitted for analysis.
        Every completed and recorded prediction is counted here.
      </p>
    </article>

    <article className="analytics-help-card">
      <span className="analytics-help-number">02</span>

      <h3>Predicted Real</h3>

      <strong className="help-real-value">{real}</strong>

      <p>
        This is the number of submitted news items that
        the machine learning model classified as REAL.
        It does not independently confirm that the news is true.
      </p>
    </article>

    <article className="analytics-help-card">
      <span className="analytics-help-number">03</span>

      <h3>Predicted Fake</h3>

      <strong className="help-fake-value">{fake}</strong>

      <p>
        This is the number of submitted news items that
        the model classified as FAKE based on patterns
        learned from its training dataset.
      </p>
    </article>

    <article className="analytics-help-card">
      <span className="analytics-help-number">04</span>

      <h3>Average Confidence</h3>

      <strong>{averageConfidence.toFixed(2)}%</strong>

      <p>
        This represents the average confidence score
        reported by the model across your recorded predictions.
        It is not a guarantee of factual accuracy.
      </p>
    </article>

  </div>

  <div className="analytics-help-note">
    <ShieldCheck size={21} />

    <div>
      <h3>Important to Remember</h3>

      <p>
        News Suraksha is a machine learning based
        classification system, not an independent fact-checking
        service. Always verify important news through reliable
        sources before accepting or sharing it.
      </p>
    </div>
  </div>

 </section>
    </div>
  );
}

export default Analytics;
