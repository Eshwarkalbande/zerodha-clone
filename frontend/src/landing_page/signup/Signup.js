import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@stocknest/brand";
import config from "../../config";
import { useAuth } from "../../AuthContext";

function Signup() {
  const { acceptSession } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlow, setIsSlow] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

  useEffect(() => {
    if (!isSubmitting) {
      setIsSlow(false);
      return undefined;
    }

    const timer = window.setTimeout(() => setIsSlow(true), 3000);
    return () => window.clearTimeout(timer);
  }, [isSubmitting]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email.";
    }
    if (!form.password) next.password = "Password is required.";
    else if (form.password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }
    if (!form.confirmPassword) {
      next.confirmPassword = "Confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      next.confirmPassword = "Passwords do not match.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`${config.apiUrl}/api/signup`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 409) {
        setMessage("An account with this email already exists.");
      } else if (!response.ok) {
        setMessage(data.error || "Signup could not be completed. Please try again.");
      } else {
        try {
          acceptSession(data);
          setSuccess(true);
        } catch (sessionError) {
          setMessage(
            sessionError instanceof Error
              ? sessionError.message
              : "The account was created, but sign-in could not be completed."
          );
        }
      }
    } catch (error) {
      console.error("Signup request failed:", error);
      setMessage(
        error instanceof Error
          ? error.message
          : "The server could not be reached. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  const renderField = (name, label, type) => (
    <div className="mb-3" key={name}>
      <label className="form-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        className={`form-control${errors[name] ? " is-invalid" : ""}`}
        value={form[name]}
        onChange={updateField}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        autoComplete={
          name === "name" ? "name" :
            name === "email" ? "email" :
              name === "password" ? "new-password" : "new-password"
        }
      />
      {errors[name] && (
        <div className="invalid-feedback" id={`${name}-error`}>
          {errors[name]}
        </div>
      )}
    </div>
  );

  return (
    <main className="container py-5 signup-page">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="text-center mb-3">
            <Link to="/" className="btn hero-home-link">
              Back to Home
            </Link>
          </div>
          <h1 className="mb-3 text-center">Create a demo profile</h1>
          <p className="auth-tagline">{BRAND.tagline}</p>
          <p className="text-center text-muted mb-4">
            Educational project only. No real account or trades are created.
          </p>
          {success ? (
            <div className="alert alert-success" role="status">
              <p className="mb-3">
                <i className="fa-solid fa-circle-check me-2" aria-hidden="true" />
                Your demo profile has been created.
              </p>
              <a className="btn btn-primary" href={config.dashboardUrl}>
                Go to dashboard
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {renderField("name", "Name", "text")}
              {renderField("email", "Email", "email")}
              {renderField("password", "Password", showPasswords ? "text" : "password")}
              {renderField(
                "confirmPassword",
                "Confirm password",
                showPasswords ? "text" : "password"
              )}
              <div className="auth-password-toggle">
                <button
                  type="button"
                  className="btn btn-link p-0"
                  aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                  onClick={() => setShowPasswords((show) => !show)}
                >
                  <i
                    className={`fa-solid ${showPasswords ? "fa-eye-slash" : "fa-eye"} me-2`}
                    aria-hidden="true"
                  />
                  {showPasswords ? "Hide passwords" : "Show passwords"}
                </button>
              </div>
              {isSlow && (
                <p className="text-muted" role="status">
                  Waking up the demo server, this can take up to 30 seconds.
                </p>
              )}
              {message && <div className="alert alert-danger" role="alert">{message}</div>}
              <button
                type="submit"
                className="btn btn-primary auth-submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                )}
                {isSubmitting ? "Creating profile…" : "Sign up"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default Signup;
