
import { useState } from "react";
import {
  Search,
  GitCompareArrows,
  FileText,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  RotateCcw,
  Info,
  Database,
  BookOpen,
  CalendarDays,
  Tag,
  CheckCircle2,
} from "lucide-react";

const API_BASE_URL = "http://127.0.0.1:8000";

const SAMPLE_NEWS =
  "The government announced a new public transport project to improve connectivity. The plan includes additional electric buses, new routes and upgraded passenger facilities to make daily travel more convenient for residents.";

function SimilarNews() {
  const [newsText, setNewsText] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [totalMatches, setTotalMatches] = useState(0);

  const handleSearch = async (event) => {
    event.preventDefault();

    const trimmedText = newsText.trim();

    setError("");
    setResults([]);
    setSearched(false);
    setTotalMatches(0);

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
      const response = await fetch(
        `${API_BASE_URL}/similar-news`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            news_text: trimmedText,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.message ||
          "Unable to find similar news."
        );
      }

      if (!data.success) {
        throw new Error("Similar news search was unsuccessful.");
      }

      const matches = Array.isArray(data.similar_news)
        ? data.similar_news
        : [];

      setResults(matches);
      setTotalMatches(
        Number(data.total_matches) || matches.length
      );
      setSearched(true);

    } catch (err) {
      console.error("Similar news error:", err);

      setError(
        err.message ||
        "Something went wrong. Please check your backend."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setNewsText("");
    setResults([]);
    setError("");
    setSearched(false);
    setTotalMatches(0);
  };

  const loadExample = () => {
    setNewsText(SAMPLE_NEWS);
    setError("");
    setResults([]);
    setSearched(false);
  };

  const formatSimilarity = (value) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return "0.00%";
    }

    return `${number.toFixed(2)}%`;
  };

  return (
    <div className="similar-page">

      {/* PAGE HEADING */}

      <div className="similar-heading">
        <span className="section-eyebrow">
          NEWS INTELLIGENCE
        </span>

        <h1>Similar News Finder</h1>

        <p>
          Discover articles in the existing dataset that contain
          similar words, topics and textual patterns.
        </p>
      </div>

      {/* HERO */}

      <section className="similar-hero">

        <div className="similar-hero-icon">
          <GitCompareArrows size={28} />
        </div>

        <div>
          <span className="similar-kicker">
            CONTENT COMPARISON ENGINE
          </span>

          <h2>
            Find connections between news stories.
          </h2>

          <p>
            Compare your news article with the existing dataset
            using TF-IDF and Cosine Similarity.
          </p>
        </div>

      </section>

      {/* INSTRUCTIONS */}

      <section className="similar-method-card">

        <div className="similar-method-icon">
          <BookOpen size={22} />
        </div>

        <div>
          <h3>How to use Similar News Finder</h3>

          <ol>
            <li>
              Paste a news headline or article in the text box.
            </li>

            <li>
              Click on <strong>Find Similar News</strong>.
            </li>

            <li>
              The system compares your text with articles
              stored in the dataset.
            </li>

            <li>
              Review the matching articles and their
              similarity percentages.
            </li>
          </ol>

          <p>
            Higher similarity means the text is more similar
            to the selected dataset article.
          </p>
        </div>

      </section>

      {/* SEARCH FORM */}

      <section className="similar-search-card">

        <div className="similar-section-title">

          <div className="similar-title-icon">
            <FileText size={21} />
          </div>

          <div>
            <h2>Enter News Content</h2>

            <p>
              Paste the article you want to compare.
            </p>
          </div>

        </div>

        <form onSubmit={handleSearch}>

          <label htmlFor="similar-news-input">
            News article
          </label>

          <textarea
            id="similar-news-input"
            value={newsText}
            onChange={(event) => setNewsText(event.target.value)}
            placeholder="Paste your news headline or article here..."
            rows={8}
            maxLength={20000}
            disabled={loading}
          />

          <div className="similar-input-footer">
            <span>
              {newsText.length.toLocaleString()} / 20,000 characters
            </span>

            <span>
              Minimum 10 characters
            </span>
          </div>

          <div className="similar-actions">

            <button
              type="submit"
              className="similar-primary-button"
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle
                  className="similar-spinner"
                  size={19}
                />
              ) : (
                <Search size={19} />
              )}

              {loading
                ? "Comparing News..."
                : "Find Similar News"}
            </button>

            <button
              type="button"
              className="similar-reset-button"
              onClick={handleReset}
              disabled={loading}
            >
              <RotateCcw size={17} />
              Reset
            </button>

            <button
              type="button"
              className="similar-reset-button"
              onClick={loadExample}
              disabled={loading}
            >
              <FileText size={17} />
              Load Example
            </button>

          </div>

          {error && (
            <div className="similar-alert similar-alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

        </form>

      </section>

      {/* LOADING */}

      {loading && (
        <div className="similar-loading">

          <LoaderCircle
            className="similar-spinner"
            size={28}
          />

          <h3>Comparing news articles</h3>

          <p>
            Searching the dataset for the closest textual matches...
          </p>

        </div>
      )}

      {/* RESULTS */}

      {searched && !loading && (
        <section className="similar-results-section">

          <div className="similar-results-heading">

            <div>
              <span className="similar-kicker">
                ANALYSIS RESULTS
              </span>

              <h2>Similar News Results</h2>

              <p>
                {totalMatches} matching article(s) found.
              </p>
            </div>

            <div className="similar-match-count">
              <Database size={19} />
              <strong>{totalMatches}</strong>
              <span>Matches</span>
            </div>

          </div>

          {results.length === 0 ? (

            <div className="similar-empty">

              <Search size={30} />

              <h3>No sufficiently similar articles found</h3>

              <p>
                The dataset did not contain articles with a
                similarity score of at least 5%. Try another
                article or provide more descriptive text.
              </p>

            </div>

          ) : (

            <div className="similar-results-list">

              {results.map((item, index) => {

                const similarity =
                  Math.min(
                    Math.max(Number(item.similarity) || 0, 0),
                    100
                  );

                return (
                  <article
                    className="similar-result-card"
                    key={`${item.title}-${index}`}
                  >

                    <div className="similar-result-top">

                      <span className="similar-result-number">
                        MATCH #{index + 1}
                      </span>

                      <span className="similar-label similar-label-unknown">
                        <CheckCircle2 size={15} />
                        DATASET MATCH
                      </span>

                    </div>

                    <h3 className="similar-result-title">
                      {item.title || "Untitled news article"}
                    </h3>

                    <p className="similar-result-text">
                      {item.news_text ||
                        "Article content unavailable."}
                    </p>

                    <div className="similar-result-meta">

                      {item.subject && (
                        <span>
                          <Tag size={14} />
                          {item.subject}
                        </span>
                      )}

                      {item.date && (
                        <span>
                          <CalendarDays size={14} />
                          {item.date}
                        </span>
                      )}

                    </div>

                    <div className="similar-result-bottom">

                      <div className="similar-percentage">

                        <strong>
                          {formatSimilarity(similarity)}
                        </strong>

                        <span>
                          Content similarity
                        </span>

                      </div>

                      <div className="similar-progress">

                        <div
                          className="similar-progress-fill"
                          style={{
                            width: `${similarity}%`,
                          }}
                        />

                      </div>

                    </div>

                  </article>
                );

              })}

            </div>

          )}

        </section>
      )}

      {/* EXPLANATION */}

      <section className="similar-information">

        <div className="similar-info-icon">
          <Info size={20} />
        </div>

        <div>
          <h3>Understanding Similarity Results</h3>

          <p>
            The similarity percentage represents how closely
            the submitted text resembles an article in the
            dataset. It does not measure factual accuracy.
            Similar articles may have different dataset labels.
            A high similarity score does not prove that a
            news story is true or false.
          </p>
        </div>

      </section>

      <section className="similar-method-card">

        <div className="similar-method-icon">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h3>Technology behind this feature</h3>

          <p>
            TF-IDF converts text into numerical features.
            Cosine Similarity compares these features to
            estimate textual resemblance. The system ranks
            dataset articles by their similarity score and
            displays the closest matches.
          </p>
        </div>

      </section>

    </div>
  );
}

export default SimilarNews;
