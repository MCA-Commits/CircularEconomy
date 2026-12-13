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

function validateName(name) {
  const value = name.trim();
  return value.length < 2 || value.length > 80
    ? "Name must be between 2 and 80 characters."
    : "";
}

function validatePhone(phone) {
  const value = phone.trim();
  const digits = value.replace(/\D/g, "");
  if (!PHONE_PATTERN.test(value) || digits.length < 7 || digits.length > 15) {
    return "Enter a valid phone number.";
  }
  return "";
}

export function validateRegistrationField(field, values) {
  if (field === "name") return validateName(values.name);
  if (field === "email") return validateEmail(values.email);
  if (field === "phone") return validatePhone(values.phone);
  if (field === "password") return validatePassword(values.password);
  if (field === "confirmPassword") {
    if (!values.confirmPassword) return "Confirm your password.";
    if (values.confirmPassword !== values.password) return "Passwords do not match.";
  }
  return "";
}

export function validateRegistration(values) {
  const errors = {};
  const fields = ["name", "email", "phone", "password", "confirmPassword"];

  fields.forEach((field) => {
    const error = validateRegistrationField(field, values);
    if (error) errors[field] = error;
  });

  return errors;
}
