
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  UserRound,
  Mail,
  ScanSearch,
  Sparkles,
  LoaderCircle,
  Activity,
  TrendingUp,
  Clock3,
  Newspaper,
  ArrowRight,
  Info,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import Toast from "../components/Toast";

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

function formatDate(dateValue) {
  if (!dateValue) return "Not available";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";

  return "Good Evening";
}

function getPredictionLabel(prediction) {
  const value = String(prediction || "").toUpperCase();

  if (value === "REAL") return "Real";
  if (value === "FAKE") return "Fake";

  return "Uncertain";
}

function Welcome() {
  const { user, session, loading: authLoading } = useAuth();

  const [newsText, setNewsText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanStage, setScanStage] = useState(0);

  const [scanError, setScanError] = useState("");
  const [latestScan, setLatestScan] = useState(null);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const [analytics, setAnalytics] = useState(null);
  const [history, setHistory] = useState([]);

  const [dataLoading, setDataLoading] = useState(true);
  const [dataNotice, setDataNotice] = useState("");

  const fullName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.given_name ||
    user?.email?.split("@")[0] ||
    "User";

  const firstName = fullName.trim().split(" ")[0];

  const accessToken = session?.access_token;

  // Load dashboard analytics and prediction history.
  const loadDashboardData = async () => {
    setDataLoading(true);
    setDataNotice("");

    if (!accessToken) {
      setAnalytics(null);
      setHistory([]);

      setDataNotice(
        "Your session token is unavailable. Statistics and history may not load."
      );

      setDataLoading(false);
      return;
    }

    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    const [analyticsResult, historyResult] =
      await Promise.allSettled([
        fetch(`${API_URL}/analytics`, {
          method: "GET",
          headers,
        }),

        fetch(`${API_URL}/history`, {
          method: "GET",
          headers,
        }),
      ]);

    let hasError = false;

    if (analyticsResult.status === "fulfilled") {
      try {
        const response = analyticsResult.value;
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Analytics unavailable."
          );
        }

        setAnalytics(data);
      } catch (error) {
        console.error("Analytics loading error:", error);
        setAnalytics(null);
        hasError = true;
      }
    } else {
      setAnalytics(null);
      hasError = true;
    }

    if (historyResult.status === "fulfilled") {
      try {
        const response = historyResult.value;
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "History unavailable."
          );
        }

        const records = Array.isArray(data)
          ? data
          : Array.isArray(data.history)
            ? data.history
            : [];

        setHistory(records);
      } catch (error) {
        console.error("History loading error:", error);
        setHistory([]);
        hasError = true;
      }
    } else {
      setHistory([]);
      hasError = true;
    }

    if (hasError) {
      setDataNotice(
        "Some dashboard statistics could not be loaded. Please check your backend and authentication."
      );
    }

    setDataLoading(false);
  };

  useEffect(() => {
    if (!authLoading && user) {
      loadDashboardData();
    }
  }, [authLoading, user, accessToken]);

  // Quick news analysis with scanning progress.
  const handleAnalyze = async () => {
  const trimmedText = newsText.trim();

  if (trimmedText.length < 10) {
    setScanError("Please enter at least 10 characters of news text.");
    return;
  }

  if (trimmedText.length > 20000) {
    setScanError("News text cannot exceed 20,000 characters.");
    return;
  }

  if (!accessToken) {
    setScanError("Your session has expired. Please log in again.");
    return;
  }

  setScanning(true);
  setScanStage(0);
  setScanError("");
  setLatestScan(null);

  setToast({ message: "", type: "success" });

  const stageTimer = setInterval(() => {
    setScanStage((current) => Math.min(current + 1, 2));
  }, 850);

  try {
    const response = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        news_text: trimmedText,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "News analysis failed.");
    }

    if (!data.success) {
      throw new Error(data.message || "Unable to analyse this news.");
    }

    if (data.saved_to_history !== true || !data.saved_prediction?.id) {
      throw new Error(
        "Prediction completed, but the saved database record was not returned. Please check the backend and Supabase."
      );
    }

    const result = {
      ...data.saved_prediction,
      news_text: data.saved_prediction.news_text || trimmedText,
      prediction: data.prediction,
      confidence: Number(data.confidence) || 0,
      saved_to_history: true,
    };

    setScanStage(3);
    setLatestScan(result);
    setNewsText("");

    setToast({
      message: "Prediction analysed and saved to history successfully.",
      type: "success",
    });

    await loadDashboardData();

  } catch (error) {
    console.error("Prediction error:", error);

    setScanError(
      error.message || "Unable to analyse this news."
    );

    setToast({
      message: error.message || "News analysis failed.",
      type: "error",
    });

  } finally {
    clearInterval(stageTimer);
    setScanning(false);

    setTimeout(() => {
      setScanStage(0);
    }, 700);
  }
};

  // Dashboard statistics.
  const total =
    Number(analytics?.total_predictions) || 0;

  const real =
  Number(analytics?.real_count) || 0;

  const fake =
  Number(analytics?.fake_count) || 0;

  const realPercentage =
    Number(analytics?.real_percentage) || 0;

  const fakePercentage =
    Number(analytics?.fake_percentage) || 0;

  const averageConfidence =
    Number(analytics?.average_confidence) || 0;

  const recentRecords = [
    ...(latestScan ? [latestScan] : []),

    ...history.filter(
      (record) =>
        !latestScan ||
        !(
          record.news_text === latestScan.news_text &&
          record.prediction === latestScan.prediction
        )
    ),
  ].slice(0, 4);

  const lastChecked =
    latestScan?.created_at ||
    history?.[0]?.created_at ||
    null;

  if (authLoading) {
    return (
      <div className="welcome-loading">
        <LoaderCircle
          size={30}
          className="loading-spinner"
        />
        <p>Loading your workspace...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="welcome-loading">
        <p>Please log in to access your workspace.</p>

        <Link to="/account" className="primary-button">
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="welcome-page command-center">

      {/* Welcome Banner */}
      <section className="welcome-hero">
        <div className="welcome-hero-content">
          <div className="welcome-eyebrow">
            <span className="welcome-eyebrow-dot" />
            NEWS INTELLIGENCE WORKSPACE
          </div>

          <h1>
            {getGreeting()}, {firstName}!
          </h1>

          <p>
            Your workspace is ready. Analyze news content,
            explore prediction insights and stay informed.
          </p>

          <div className="welcome-hero-actions">
            <Link to="/detect" className="primary-button">
              <ScanSearch size={18} />
              Open News Scanner
            </Link>
          </div>
        </div>

        <div className="welcome-hero-visual">
          <div className="welcome-shield">
            <ShieldCheck
              size={62}
              strokeWidth={1.5}
            />
          </div>

          <span className="welcome-visual-label">
            News Intelligence
          </span>

          <span className="welcome-visual-status">
            <span className="welcome-eyebrow-dot" />
            Analysis System Active
          </span>
        </div>
      </section>

      {/* Quick News Check */}
      <section className="command-panel quick-check-panel">

        <div className="command-panel-heading">
          <div>
            <span className="command-kicker">
              QUICK ANALYSIS
            </span>

            <h2>
              <ScanSearch size={21} />
              Quick News Check
            </h2>

            <p>
              Paste a news headline or article to get an instant
              machine learning prediction.
            </p>
          </div>

          <div className="command-live-label">
            <span className="welcome-eyebrow-dot" />
            {scanning ? "Scanning in progress" : "Ready to scan"}
          </div>
        </div>

        <textarea
          className="quick-check-input"
          value={newsText}
          onChange={(event) => {
            setNewsText(event.target.value);
            setScanError("");
          }}
          placeholder="Paste your news headline or article here..."
          maxLength={20000}
          disabled={scanning}
        />

        {/* Scanning Progress */}
        {scanning && (
          <div className="scan-progress-panel">
            <div className="scan-progress-header">
              <LoaderCircle
                size={20}
                className="loading-spinner"
              />

              <strong>
                Analysing News Content
              </strong>
            </div>

            <div className="scan-progress-track">
              <span
                style={{
                  width: `${Math.min(
                    (scanStage + 1) * 25,
                    75
                  )}%`,
                }}
              />
            </div>

            <div className="scan-stage-list">
              <p className={scanStage >= 0 ? "active" : ""}>
                {scanStage >= 0 ? "✓" : "○"}
                {" "}Checking headline patterns...
              </p>

              <p className={scanStage >= 1 ? "active" : ""}>
                {scanStage >= 1 ? "✓" : "○"}
                {" "}Processing news text...
              </p>

              <p className={scanStage >= 2 ? "active" : ""}>
                {scanStage >= 2 ? "✓" : "○"}
                {" "}Calculating credibility...
              </p>
            </div>

            <small>
              Please wait while the model processes your input.
            </small>
          </div>
        )}

        <div className="quick-check-bottom">
          <div className="sample-news-area">
            <span>Try sample:</span>

            {sampleNews.map((sample) => (
              <button
                type="button"
                key={sample.label}
                className="sample-news-chip"
                onClick={() => {
                  setNewsText(sample.text);
                  setScanError("");
                }}
                disabled={scanning}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="quick-analyze-button"
            onClick={handleAnalyze}
            disabled={
              scanning || newsText.trim().length < 10
            }
          >
            {scanning ? (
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
                Analyze Now
              </>
            )}
          </button>
        </div>

        {scanError && (
          <div className="quick-check-error">
            <AlertTriangle size={17} />
            {scanError}
          </div>
        )}

        {/* Latest Prediction Result */}
        {latestScan && (
          <div className="quick-result">
            <div className="quick-result-icon">
              {latestScan.prediction === "REAL" ? (
                <CheckCircle2 size={22} />
              ) : (
                <AlertTriangle size={22} />
              )}
            </div>

            <div className="quick-result-content">
              <span className="command-kicker">
                LATEST PREDICTION
              </span>

              <strong>
                {getPredictionLabel(latestScan.prediction)} News
              </strong>

              <span>
                Model confidence:{" "}
                {latestScan.confidence.toFixed(2)}%
              </span>
            </div>

            <Link
                 to="/history"
                 state={{ selectedPredictionId: latestScan.id }}
                 className="quick-result-link"
            >
                Full details <ArrowRight size={15} />
            </Link>
          </div>
        )}

        <p className="quick-check-disclaimer">
          <Info size={14} />
          Predictions are based on learned dataset patterns and do not
          independently verify factual accuracy.
        </p>
      </section>

      {/* Statistics */}
      <section className="command-stats-section">

        <div className="command-section-heading">
          <div>
            <span className="command-kicker">
              WORKSPACE PERFORMANCE
            </span>

            <h2>Analysis Overview</h2>
          </div>

          <span className="command-updated-label">
            {dataLoading ? "Updating..." : "Live data"}
          </span>
        </div>

        {dataNotice && (
          <div className="command-data-notice">
            <Info size={16} />
            {dataNotice}
          </div>
        )}

        <div className="command-stats-grid">

          <div className="command-stat-card">
            <div className="command-stat-top">
              <div className="command-stat-icon">
                <Activity size={20} />
              </div>

              <span>TOTAL SCANNED</span>
            </div>

            <strong>
              {dataLoading ? "—" : total}
            </strong>

            <p>Recorded predictions</p>
          </div>

          <div className="command-stat-card">
            <div className="command-stat-top">
              <div className="command-stat-icon real-stat-icon">
                <ShieldCheck size={20} />
              </div>

              <span>REAL vs FAKE</span>
            </div>

            <strong className="command-ratio">
              {dataLoading
                ? "—"
                : `${realPercentage.toFixed(1)}% / ${fakePercentage.toFixed(1)}%`}
            </strong>

            <div className="command-ratio-bar">
              <span
                style={{
                  width: `${Math.min(100, realPercentage)}%`,
                }}
              />
            </div>

            <p>
              {real} Real · {fake} Fake
            </p>
          </div>

          <div className="command-stat-card">
            <div className="command-stat-top">
              <div className="command-stat-icon confidence-stat-icon">
                <TrendingUp size={20} />
              </div>

              <span>AVG. CONFIDENCE</span>
            </div>

            <strong>
              {dataLoading
                ? "—"
                : `${averageConfidence.toFixed(1)}%`}
            </strong>

            <p>Average model confidence</p>
          </div>

          <div className="command-stat-card">
            <div className="command-stat-top">
              <div className="command-stat-icon time-stat-icon">
                <Clock3 size={20} />
              </div>

              <span>LAST CHECKED</span>
            </div>

            <strong className="command-last-checked">
              {dataLoading
                ? "—"
                : lastChecked
                  ? formatDate(lastChecked)
                  : "No scans yet"}
            </strong>

            <p>Latest available prediction</p>
          </div>

        </div>
      </section>

      {/* Recent Scans and Model Information */}
      <section className="command-bottom-grid">

        <div className="command-panel recent-scans-panel">

          <div className="command-panel-heading">
            <div>
              <span className="command-kicker">
                YOUR ACTIVITY
              </span>

              <h2>
                <Newspaper size={21} />
                Recent Scans
              </h2>
            </div>

            <Link
              to="/history"
              className="command-view-all"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          {dataLoading ? (
            <div className="command-empty-state">
              <LoaderCircle
                size={25}
                className="loading-spinner"
              />

              <p>Loading recent scans...</p>
            </div>
          ) : recentRecords.length === 0 ? (
            <div className="command-empty-state">
              <ScanSearch size={30} />

              <h3>No scans available yet</h3>

              <p>
                Your recent predictions will appear here.
              </p>

              <Link
                to="/detect"
                className="command-empty-link"
              >
                Scan your first news
                <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="recent-scan-list">
              {recentRecords.map((record, index) => {
                const label = getPredictionLabel(
                  record.prediction
                );

                const confidence =
                  Number(record.confidence) || 0;

                return (
                  <div
                    className="recent-scan-item"
                    key={
                      record.id ||
                      `${record.created_at}-${index}`
                    }
                  >
                    <div className="recent-scan-main">
                      <div
                        className={`recent-scan-icon ${label.toLowerCase()}`}
                      >
                        {label === "Real" ? (
                          <ShieldCheck size={18} />
                        ) : (
                          <AlertTriangle size={18} />
                        )}
                      </div>

                      <div className="recent-scan-text">
                        <strong>
                          {record.news_text || "News prediction"}
                        </strong>

                        <span>
                          {formatDate(record.created_at)}
                        </span>
                      </div>
                    </div>

                    <div className="recent-scan-meta">
                      <span
                        className={`prediction-badge ${label.toLowerCase()}`}
                      >
                        {label}
                      </span>

                      <span className="recent-confidence">
                        {confidence.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Model Information */}
        <div className="command-panel model-info-panel">

          <div className="command-panel-heading">
            <div>
              <span className="command-kicker">
                BEHIND THE PREDICTION
              </span>

              <h2>
                <ShieldCheck size={21} />
                Model Information
              </h2>
            </div>
          </div>

          <div className="model-status-card">
            <div className="model-status-icon">
              <Activity size={22} />
            </div>

            <div>
              <strong>ML Classification Model</strong>
              <span>TF-IDF + Logistic Regression</span>
            </div>

            <span className="model-active-dot" />
          </div>

          <div className="model-flow">

            <div className="model-flow-step">
              <span>01</span>

              <div>
                <strong>Paste News</strong>
                <p>Enter headline or article text.</p>
              </div>
            </div>

            <div className="model-flow-line" />

            <div className="model-flow-step">
              <span>02</span>

              <div>
                <strong>NLP Processing</strong>
                <p>Text cleaning and TF-IDF features.</p>
              </div>
            </div>

            <div className="model-flow-line" />

            <div className="model-flow-step">
              <span>03</span>

              <div>
                <strong>Prediction Score</strong>
                <p>Model returns REAL or FAKE prediction.</p>
              </div>
            </div>

          </div>

          <div className="model-quick-tip">
            <Sparkles size={18} />

            <div>
              <strong>Quick Tip</strong>

              <p>
                Analyse the complete news article when available.
                A short headline may not provide enough context.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* Account Information */}
      <section className="welcome-user-section">

        <div className="welcome-section-heading">
          <div>
            <span className="welcome-section-kicker">
              ACCOUNT OVERVIEW
            </span>

            <h2>Your Profile</h2>
          </div>
        </div>

        <div className="welcome-user-card">

          <div className="welcome-user-avatar">
            <UserRound size={25} />
          </div>

          <div className="welcome-user-details">
            <span className="welcome-user-label">
              SIGNED IN AS
            </span>

            <h3>{fullName}</h3>

            <div className="welcome-user-email">
              <Mail size={14} />
              <span>{user.email}</span>
            </div>
          </div>

          <div className="welcome-user-status">
            <span className="welcome-eyebrow-dot" />
            Active
          </div>

        </div>
      </section>

      {/* Welcome Information */}
      <section className="welcome-info-section">

        <div className="welcome-info-icon">
          <Sparkles size={20} />
        </div>

        <div>
          <h3>Welcome to News Suraksha</h3>

          <p>
            This platform uses machine learning and natural language
            processing to classify news text. Its predictions are not
            independent fact verification.
          </p>
        </div>

      </section>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() =>
          setToast({
            message: "",
            type: "success",
          })
        }
      />

    </div>
  );
}

export default Welcome;