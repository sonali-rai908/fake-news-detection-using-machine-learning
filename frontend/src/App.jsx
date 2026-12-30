
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
import About from "./pages/About";
import DetectNews from "./pages/DetectNews";
import History from "./pages/History";
import Analytics from "./pages/Analytics";
import Account from "./pages/Account";
import SimilarNews from "./pages/SimilarNews";
import ExplainableAI from "./pages/ExplainableAI";
import Settings from "./pages/Settings";
import Welcome from "./pages/Welcome";

import "./App.css";
import "./AuthPages.css";

function LoadingScreen() {
  return (
    <div className="auth-loading-screen">
      <div className="auth-loading-spinner" />
      <p>Loading News Suraksha...</p>
    </div>
  );
}

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return (
      <Navigate
        to="/account"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

function WorkspaceLayout() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Return to News Suraksha</a>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/account" element={<Account />} />

      <Route path="/about" element={<About />} />

      <Route
        element={
          <RequireAuth>
            <WorkspaceLayout />
          </RequireAuth>
        }
      >
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/detect" element={<DetectNews />} />
        <Route path="/history" element={<History />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/similar-news" element={<SimilarNews />} />
        <Route path="/explainable-ai" element={<ExplainableAI />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="/404" element={<NotFound />} />

      <Route
        path="*"
        element={<Navigate to="/404" replace />}
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
