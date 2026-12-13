import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import {
  validateRegistration,
  validateRegistrationField,
} from "../auth/validation.js";
import { AuthLayout } from "../components/AuthLayout.jsx";
import { PasswordField } from "../components/PasswordField.jsx";
import { TextField } from "../components/TextField.jsx";
import "../styles/auth.css";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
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
    const error = validateRegistrationField(field, values);
    setErrors((current) => ({ ...current, [field]: error }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateRegistration(values);
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      const user = await register({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
        password: values.password,
      });
      navigate("/", {
        replace: true,
        state: { notice: `Welcome to ReCircle, ${user.name}! Your account is ready.` },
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
      eyebrow="A BETTER WAY TO PASS IT ON"
      title="Join ReCircle"
      description="Create an account and be part of the change."
    >
      <form className="auth-form register-form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        <TextField
          id="name"
          label="Full name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={update("name")}
          onBlur={() => validateField("name")}
          error={errors.name}
        />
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
        <TextField
          id="phone"
          label="Phone number"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+1 (555) 000-0000"
          value={values.phone}
          onChange={update("phone")}
          onBlur={() => validateField("phone")}
          error={errors.phone}
        />
        <PasswordField
          id="password"
          label="Password"
          value={values.password}
          onChange={update("password")}
          onBlur={() => validateField("password")}
          autoComplete="new-password"
          error={errors.password}
        />
        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          value={values.confirmPassword}
          onChange={update("confirmPassword")}
          onBlur={() => validateField("confirmPassword")}
          autoComplete="new-password"
          error={errors.confirmPassword}
        />
        <button className="auth-submit" type="submit" disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}{" "}
          <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
