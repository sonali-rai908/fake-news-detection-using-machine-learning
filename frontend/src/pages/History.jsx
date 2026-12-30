
import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";

import {
  History as HistoryIcon,
  Search,
  RefreshCw,
  Trash2,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Clock3,
  Filter,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const API_URL = "http://127.0.0.1:8000";

function History() {
  const { session, loading: authLoading } = useAuth();
   const location = useLocation();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selectedItem, setSelectedItem] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchHistory = useCallback(async () => {
    const token = session?.access_token;
    const selectedId = location.state?.selectedPredictionId;

    if (!token) {
      setHistory([]);
      setLoading(false);
      setError("Please log in to view your prediction history.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/history`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to load prediction history."
        );
      }

     const records = Array.isArray(data)
      ? data
     : Array.isArray(data.history)
       ? data.history
       : [];

     setHistory(records);

     const selectedId = location.state?.selectedPredictionId;

     if (selectedId) {
        const matchingRecord = records.find(
        (item) => String(item.id) === String(selectedId)
       );

       if (matchingRecord) {
         setSelectedItem(matchingRecord);
        }
      } 
    } catch (err) {
      setError(
        err.message || "Something went wrong while loading history."
      );
    } finally {
      setLoading(false);
    }
  }, [session?.access_token]);

  useEffect(() => {
    if (!authLoading) {
      fetchHistory();
    }
  }, [authLoading, fetchHistory]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this prediction record?"
    );

    if (!confirmed) return;

    const token = session?.access_token;

    if (!token) {
      setError("Please log in before deleting a record.");
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(`${API_URL}/history/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to delete this record."
        );
      }

      setHistory((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    } catch (err) {
      setError(err.message || "Unable to delete this record.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredHistory = history.filter((item) => {
    const matchesSearch = (item.news_text || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      filter === "ALL" || item.prediction === filter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateValue) => {
    if (!dateValue) return "Date unavailable";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const realCount = history.filter(
    (item) => item.prediction === "REAL"
  ).length;

  const fakeCount = history.filter(
    (item) => item.prediction === "FAKE"
  ).length;

  if (authLoading) {
    return (
      <div className="history-page">
        <div className="history-empty-state">
          <RefreshCw size={28} className="loading-icon" />
          <h3>Checking your account...</h3>
          <p>Please wait while your session is loading.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <section className="page-heading">
        <div>
          <span className="section-eyebrow">
            <HistoryIcon size={15} /> YOUR ACTIVITY
          </span>

          <h1>Prediction History</h1>

          <p>
            Review your previous news analyses and prediction results.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={fetchHistory}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </section>

      <section className="history-stats">
        <div className="history-stat-card">
          <div className="history-stat-icon">
            <FileText size={20} />
          </div>
          <div>
            <span>Total Analyses</span>
            <h2>{history.length}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon real">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span>Predicted Real</span>
            <h2>{realCount}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon fake">
            <AlertTriangle size={20} />
          </div>
          <div>
            <span>Predicted Fake</span>
            <h2>{fakeCount}</h2>
          </div>
        </div>
      </section>

      <section className="history-content-card">
        <div className="history-toolbar">
          <div className="history-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search analysed news..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          <div className="history-filter">
            <Filter size={16} />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter predictions"
            >
              <option value="ALL">All Results</option>
              <option value="REAL">Predicted Real</option>
              <option value="FAKE">Predicted Fake</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="history-message error">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="history-empty-state">
            <RefreshCw size={28} className="loading-icon" />
            <h3>Loading history...</h3>
            <p>Please wait while your records are being fetched.</p>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="history-empty-state">
            <HistoryIcon size={34} />
            <h3>
              {history.length === 0
                ? "No prediction history yet"
                : "No matching records found"}
            </h3>
            <p>
              {history.length === 0
                ? "Your saved news predictions will appear here after analysis."
                : "Try changing your search or filter."}
            </p>
          </div>
        ) : (
          <div className="history-list">
            {filteredHistory.map((item) => (
              <article className="history-item" key={item.id}>
                <div className="history-item-main">
                  <div className="history-item-top">
                    <span
                      className={`prediction-badge ${
                        item.prediction === "REAL" ? "real" : "fake"
                      }`}
                    >
                      {item.prediction}
                    </span>

                    <span className="history-date">
                      <Clock3 size={13} />
                      {formatDate(item.created_at)}
                    </span>
                  </div>

                  <p className="history-news-text">
                    {item.news_text}
                  </p>

                  <div className="history-item-bottom">
                    <span>
                      Confidence:{" "}
                      <strong>
                        {Number(item.confidence).toFixed(2)}%
                      </strong>
                    </span>

                    <div className="history-item-actions">
                      <button
                        className="history-view-button"
                        onClick={() => setSelectedItem(item)}
                      >
                        View Details
                      </button>

                      <button
                        className="history-delete-button"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        aria-label="Delete prediction"
                        title="Delete prediction"
                      >
                        {deletingId === item.id ? (
                          <RefreshCw size={16} />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selectedItem && (
        <div
          className="history-modal-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="history-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="history-modal-header">
              <div>
                <span className="section-eyebrow">
                  ANALYSIS DETAILS
                </span>
                <h2>Prediction Record</h2>
              </div>

              <button
                className="history-modal-close"
                onClick={() => setSelectedItem(null)}
                aria-label="Close details"
              >
                <X size={19} />
              </button>
            </div>

            <span
              className={`prediction-badge ${
                selectedItem.prediction === "REAL" ? "real" : "fake"
              }`}
            >
              {selectedItem.prediction}
            </span>

            <div className="history-detail-block">
              <span>News Content</span>
              <p>{selectedItem.news_text}</p>
            </div>

            <div className="history-detail-grid">
              <div>
                <span>Model Confidence</span>
                <strong>
                  {Number(selectedItem.confidence).toFixed(2)}%
                </strong>
              </div>

              <div>
                <span>Analysed On</span>
                <strong>
                  {formatDate(selectedItem.created_at)}
                </strong>
              </div>
            </div>

            <p className="history-disclaimer">
              This result represents the model's classification, not
              independent verification of the news.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default History;
