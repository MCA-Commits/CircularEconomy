import { useState } from "react";

export function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  error,
  labelAction,
  onBlur,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="form-field">
      <div className="password-field-heading">
        <label htmlFor={id}>{label}</label>
        {labelAction}
      </div>
      <div className="password-input">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          required
        />
        <button
          className="password-toggle"
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {error && (
        <span className="field-error" id={`${id}-error`} aria-live="polite">
          {error}
        </span>
      )}
    </div>
  );
}
