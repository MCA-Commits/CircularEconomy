import { useState } from "react";
import { Link } from "react-router-dom";
import { validateEmail } from "../auth/validation.js";
import { AuthLayout } from "../components/AuthLayout.jsx";
import { TextField } from "../components/TextField.jsx";
import "../styles/auth.css";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const validationError = validateEmail(email);
    setError(validationError);
    setMessage("");
    if (validationError) return;

    setMessage(
      "Password reset email isn’t configured yet. Please contact the marketplace team for help.",
    );
  }

  return (
    <AuthLayout
      eyebrow="LET’S GET YOU BACK"
      title="Reset password"
      description="Enter the email address linked to your account."
    >
      {message && (
        <p className="form-notice" role="status">
          {message}
        </p>
      )}
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <TextField
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
            setMessage("");
          }}
          onBlur={() => setError(validateEmail(email))}
          error={error}
        />
        <button className="auth-submit" type="submit">
          Continue <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="auth-switch">
        Remembered your password? <Link to="/login">Back to sign in</Link>
      </p>
    </AuthLayout>
  );
}
