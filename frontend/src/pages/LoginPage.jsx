import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { validateEmail, validatePassword } from "../auth/validation.js";
import { AuthLayout } from "../components/AuthLayout.jsx";
import { PasswordField } from "../components/PasswordField.jsx";
import { TextField } from "../components/TextField.jsx";
import "../styles/auth.css";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: "" }));
      setFormError("");
    };
  }

  function validateField(field) {
    const error =
      field === "email"
        ? validateEmail(values.email)
        : validatePassword(values.password);
    setErrors((current) => ({ ...current, [field]: error }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const emailError = validateEmail(values.email);
    const passwordError = validatePassword(values.password);
    if (emailError) nextErrors.email = emailError;
    if (passwordError) nextErrors.password = passwordError;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      const user = await login({
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });
      navigate("/", {
        replace: true,
        state: { notice: `Welcome back, ${user.name}! You’re signed in.` },
      });
    } catch (error) {
      setFormError(error.message);
      setErrors(error.errors || {});
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="YOUR CIRCULAR JOURNEY STARTS HERE"
      title="Welcome back"
      description="Sign in to pick up where you left off."
    >
      {location.state?.notice && (
        <p className="form-notice" role="status">
          {location.state.notice}
        </p>
      )}
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        <TextField
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={update("email")}
          onBlur={() => validateField("email")}
          error={errors.email}
        />
        <PasswordField
          id="password"
          label="Password"
          value={values.password}
          onChange={update("password")}
          onBlur={() => validateField("password")}
          autoComplete="current-password"
          error={errors.password}
          labelAction={<Link to="/forgot-password">Forgot password?</Link>}
        />
        <button className="auth-submit" type="submit" disabled={submitting}>
          {submitting ? "Signing in…" : "Sign in"} <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="auth-switch">
        New to ReCircle? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
