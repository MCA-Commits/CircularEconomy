const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export function validateEmail(email) {
  const value = email.trim();
  if (!value) return "Enter your email address.";
  if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
    return "Enter a valid email address.";
  }
  return "";
}

export function validatePassword(password) {
  if (password.length < 8) return "Use at least 8 characters.";
  if (new TextEncoder().encode(password).length > 72) {
    return "Password must be 72 bytes or fewer.";
  }
  return "";
}

export function validateRegistration(values) {
  const errors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "");
  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);

  if (name.length < 2 || name.length > 80) {
    errors.name = "Name must be between 2 and 80 characters.";
  }
  if (emailError) errors.email = emailError;
  if (
    !PHONE_PATTERN.test(phone) ||
    digits.length < 7 ||
    digits.length > 15
  ) {
    errors.phone = "Enter a valid phone number.";
  }
  if (passwordError) errors.password = passwordError;
  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
