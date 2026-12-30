
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  LogOut,
  KeyRound,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  ArrowLeft,
} from "lucide-react";
import { supabase } from "../lib/supabase";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const emptyForm = {
  full_name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function getApiMessage(data, fallback) {
  if (typeof data?.detail === "string") return data.detail;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.error === "string") return data.error;
  return fallback;
}

async function readResponse(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function Account() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [user, setUser] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const redirectAfterLogin =
    location.state?.from?.pathname || "/welcome";

  useEffect(() => {
    let mounted = true;

    const restoreSession = async () => {
      try {
        const { data, error: sessionError } =
          await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (mounted) {
          setUser(data?.session?.user || null);
        }
      } catch (err) {
        console.error("Session restore failed:", err);
        if (mounted) setUser(null);
      } finally {
        if (mounted) setSessionLoading(false);
      }
    };

    restoreSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUser(session?.user || null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!sessionLoading && user) {
      navigate("/welcome", { replace: true });
    }
  }, [sessionLoading, user, navigate]);

  const resetMessages = () => {
    setError("");
    setMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    resetMessages();
  };

  const saveSession = async (session) => {
    if (!session?.access_token || !session?.refresh_token) {
      throw new Error("The authentication response did not contain a valid session.");
    }

    const { data, error: sessionError } =
      await supabase.auth.setSession({
        access_token: session.access_token,
        refresh_token: session.refresh_token,
      });

    if (sessionError) throw sessionError;

    if (!data?.session?.user) {
      throw new Error("Unable to verify the signed-in user.");
    }

    setUser(data.session.user);
    return data.session;
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    resetMessages();

    const email = formData.email.trim();

    if (!email || !formData.password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password: formData.password,
        }),
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          getApiMessage(data, "Login failed. Please check your credentials.")
        );
      }

      const session = data.session || data;
      await saveSession(session);

      navigate(redirectAfterLogin, { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong during login.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (event) => {
    event.preventDefault();
    resetMessages();

    const fullName = formData.full_name.trim();
    const email = formData.email.trim();

    if (!fullName || !email || !formData.password) {
      setError("Please complete all required fields.");
      return;
    }

    if (fullName.length < 2) {
      setError("Full name must contain at least 2 characters.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password: formData.password,
        }),
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          getApiMessage(data, "Account creation failed. Please try again.")
        );
      }

      const session = data.session || data;

      if (session?.access_token && session?.refresh_token) {
        await saveSession(session);
        navigate("/welcome", { replace: true });
      } else {
        setMessage(
          "Account created successfully. Please verify your email, then log in."
        );

        setActiveTab("login");
        setFormData({
          ...emptyForm,
          email,
        });
      }
    } catch (err) {
      setError(err.message || "Something went wrong during signup.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    resetMessages();
    setLoading(true);

    try {
      const { error: oauthError } =
        await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}/welcome`,
          },
        });

      if (oauthError) throw oauthError;
    } catch (err) {
      setError(err.message || "Google sign-in could not be started.");
      setLoading(false);
    }
  };

  const handlePasswordReset = async (event) => {
    event.preventDefault();
    resetMessages();

    const email = formData.email.trim();

    if (!email) {
      setError("Please enter your registered email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/password-reset`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          getApiMessage(data, "Unable to send password reset email.")
        );
      }

      setMessage(
        getApiMessage(
          data,
          "If the account exists, a password reset email will be sent."
        )
      );
    } catch (err) {
      setError(err.message || "Password reset request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    resetMessages();
    setLoading(true);

    try {
      const { error: logoutError } = await supabase.auth.signOut();

      if (logoutError) throw logoutError;

      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");

      setUser(null);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to log out.");
    } finally {
      setLoading(false);
    }
  };

  if (sessionLoading) {
    return (
      <div className="welcome-loading">
        <LoaderCircle className="account-spinner" size={30} />
        <p>Checking your account...</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="account-page">
        <div className="account-heading">
          <span className="section-eyebrow">YOUR PERSONAL SPACE</span>
          <h1>Account & Security</h1>
          <p>Manage your News Suraksha account and session.</p>
        </div>

        <div className="account-layout">
          <section className="account-intro">
            <div className="account-shield">
              <ShieldCheck size={38} />
            </div>
            <span className="account-kicker">NEWS SURAKSHA</span>
            <h2>Your account. Your security.</h2>
            <p>
              Your personal news analysis workspace is protected through
              Supabase authentication.
            </p>
          </section>

          <section className="account-form-card">
            <div className="account-profile">
              <div className="account-profile-icon">
                <UserRound size={32} />
              </div>

              <span className="account-kicker">ACCOUNT OVERVIEW</span>
              <h2>
                Welcome,{" "}
                {user.user_metadata?.full_name ||
                  user.user_metadata?.name ||
                  "User"}
              </h2>

              <div className="account-profile-details">
                <div className="account-detail-row">
                  <Mail size={19} />
                  <div>
                    <span>Email address</span>
                    <strong>{user.email || "Email unavailable"}</strong>
                  </div>
                </div>

                <div className="account-detail-row">
                  <ShieldCheck size={19} />
                  <div>
                    <span>Account status</span>
                    <strong>Session active</strong>
                  </div>
                </div>
              </div>

              {error && (
                <div className="account-alert account-alert-error">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="button"
                className="account-submit-button"
                onClick={handleLogout}
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="account-spinner" size={19} />
                ) : (
                  <LogOut size={19} />
                )}
                {loading ? "Signing out..." : "Log Out"}
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="account-page">
      <div className="account-heading">
        <span className="section-eyebrow">YOUR PERSONAL SPACE</span>
        <h1>Account & Security</h1>
        <p>
          Sign in or create an account to access your personal News Suraksha
          workspace.
        </p>
      </div>

      <div className="account-layout">
        <section className="account-intro">
          <div className="account-shield">
            <ShieldCheck size={38} />
          </div>

          <span className="account-kicker">NEWS SURAKSHA</span>

          <h2>
            Your account.
            <br />
            Your security.
          </h2>

          <p>
            Access your news analysis workspace through a secure account.
            Your account helps you manage your personal activity.
          </p>

          <div className="account-benefit">
            <ShieldCheck size={19} />
            <span>Secure authentication with Supabase</span>
          </div>

          <div className="account-benefit">
            <UserRound size={19} />
            <span>Personal account access</span>
          </div>
        </section>

        <section className="account-form-card">
          <div className="account-tabs">
            <button
              type="button"
              className={activeTab === "login" ? "active" : ""}
              onClick={() => {
                setActiveTab("login");
                resetMessages();
              }}
            >
              <LogIn size={17} />
              Login
            </button>

            <button
              type="button"
              className={activeTab === "signup" ? "active" : ""}
              onClick={() => {
                setActiveTab("signup");
                resetMessages();
              }}
            >
              <UserPlus size={17} />
              Sign Up
            </button>
          </div>

          <div className="account-form-heading">
            <span className="account-kicker">
              {activeTab === "login"
                ? "WELCOME BACK"
                : activeTab === "signup"
                  ? "CREATE YOUR ACCOUNT"
                  : "ACCOUNT RECOVERY"}
            </span>

            <h2>
              {activeTab === "login"
                ? "Sign in to continue"
                : activeTab === "signup"
                  ? "Create an account"
                  : "Reset your password"}
            </h2>

            <p>
              {activeTab === "login"
                ? "Enter your credentials to access your workspace."
                : activeTab === "signup"
                  ? "Join News Suraksha and access your personal workspace."
                  : "Enter your registered email to receive reset instructions."}
            </p>
          </div>

          {error && (
            <div className="account-alert account-alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {message && (
            <div className="account-alert account-alert-success">
              <ShieldCheck size={18} />
              <span>{message}</span>
            </div>
          )}

          <form
            onSubmit={
              activeTab === "login"
                ? handleLogin
                : activeTab === "signup"
                  ? handleSignup
                  : handlePasswordReset
            }
            className="account-form"
          >
            {activeTab === "signup" && (
              <>
                <label htmlFor="account-full-name">Full Name</label>
                <div className="account-input-wrap">
                  <UserRound size={19} />
                  <input
                    id="account-full-name"
                    type="text"
                    name="full_name"
                    placeholder="Enter your full name"
                    value={formData.full_name}
                    onChange={handleChange}
                    autoComplete="name"
                    minLength={2}
                    required
                  />
                </div>
              </>
            )}

            <label htmlFor="account-email">Email Address</label>
            <div className="account-input-wrap">
              <Mail size={19} />
              <input
                id="account-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            {activeTab !== "reset" && (
              <>
                <label htmlFor="account-password">Password</label>
                <div className="account-input-wrap">
                  <LockKeyhole size={19} />
                  <input
                    id="account-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete={
                      activeTab === "login"
                        ? "current-password"
                        : "new-password"
                    }
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="account-password-toggle"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </>
            )}

            {activeTab === "signup" && (
              <>
                <label htmlFor="account-confirm-password">
                  Confirm Password
                </label>
                <div className="account-input-wrap">
                  <KeyRound size={19} />
                  <input
                    id="account-confirm-password"
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                </div>
              </>
            )}

            {activeTab === "login" && (
              <button
                type="button"
                className="account-forgot-link"
                onClick={() => {
                  setActiveTab("reset");
                  resetMessages();
                }}
              >
                Forgot password?
              </button>
            )}

            <button
              type="submit"
              className="account-submit-button"
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle className="account-spinner" size={19} />
              ) : activeTab === "login" ? (
                <LogIn size={19} />
              ) : activeTab === "signup" ? (
                <UserPlus size={19} />
              ) : (
                <KeyRound size={19} />
              )}

              {loading
                ? "Please wait..."
                : activeTab === "login"
                  ? "Sign In"
                  : activeTab === "signup"
                    ? "Create Account"
                    : "Send Reset Link"}
            </button>
          </form>

          {activeTab === "login" && (
            <>
              <div className="account-google-divider">
                <span>OR CONTINUE WITH</span>
              </div>

              <button
                type="button"
                className="account-google-button"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <span className="account-google-mark">G</span>
                Continue with Google
              </button>
            </>
          )}

          {activeTab === "reset" && (
            <button
              type="button"
              className="account-back-link"
              onClick={() => {
                setActiveTab("login");
                resetMessages();
              }}
            >
              <ArrowLeft size={16} />
              Back to Login
            </button>
          )}

          <div className="account-security-note">
            <ShieldCheck size={17} />
            <span>Your credentials are handled through Supabase Auth.</span>
          </div>
        </section>
      </div>

      <div className="welcome-footer">
        <p>
          <ShieldCheck size={16} />
          News Suraksha · AI-powered news analysis
        </p>
        <button
          type="button"
          className="welcome-logout-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Account;
