import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@stocknest/brand";
import config from "../../config";
import { useAuth } from "../../AuthContext";

function getDashboardDestination() {
  const fallback = config.dashboardUrl || "/";
  const requestedDestination = new URLSearchParams(window.location.search).get("next");
  if (!requestedDestination) return fallback;

  try {
    const requestedUrl = new URL(requestedDestination);
    const dashboardOrigin = config.dashboardUrl ? new URL(config.dashboardUrl).origin : "";
    return dashboardOrigin && requestedUrl.origin === dashboardOrigin
      ? requestedUrl.href
      : fallback;
  } catch {
    return fallback;
  }
}

function Login() {
  const { acceptSession } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setMessage("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${config.apiUrl}/api/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(data.error || "Login could not be completed. Please try again.");
        return;
      }
      acceptSession(data);
      setIsSignedIn(true);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "The server could not be reached. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container py-5 login-page">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="text-center mb-3">
            <Link to="/" className="btn hero-home-link">Back to Home</Link>
          </div>
          <h1 className="mb-3 text-center">Log in to your demo profile</h1>
          <p className="auth-tagline">{BRAND.tagline}</p>
          <p className="text-center text-muted mb-4">
            Sign in to open your educational dashboard.
          </p>
          {isSignedIn ? (
            <div className="alert alert-success" role="status">
              <p>You’re signed in as {email.trim()}.</p>
              <a className="btn btn-primary" href={getDashboardDestination()}>
                Continue to dashboard
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  className="form-control"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-describedby={message ? "login-error" : undefined}
                />
              </div>
              <div className="mb-2">
                <label className="form-label" htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  className="form-control"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-describedby={message ? "login-error" : undefined}
                />
              </div>
              <div className="auth-password-toggle">
                <button
                  type="button"
                  className="btn btn-link p-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? "Hide password" : "Show password"}
                </button>
              </div>
              {message && <div className="alert alert-danger" id="login-error" role="alert">{message}</div>}
              <button className="btn btn-primary auth-submit-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Signing in…" : "Log in"}
              </button>
            </form>
          )}
          <p className="text-center mt-4">
            New to the demo? <Link to="/signup">Open an account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;