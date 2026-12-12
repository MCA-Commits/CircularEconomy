const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export function validateEmail(email) {
  const value = normalizeEmail(email);
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

export function validateLogin(body = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) body = {};
  const errors = {};
  const email = normalizeEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";

  if (!validateEmail(email)) errors.email = "Enter a valid email address.";
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    errors.password = "Password must be between 8 and 72 bytes.";
  }

  return { errors, values: { email, password } };
}

export function validateRegistration(body = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) body = {};
  const errors = {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = normalizeEmail(body.email);
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2 || name.length > 80) {
    errors.name = "Name must be between 2 and 80 characters.";
  }
  if (!validateEmail(email)) errors.email = "Enter a valid email address.";
  if (
    !PHONE_PATTERN.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "Enter a valid phone number.";
  }
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    errors.password = "Password must be between 8 and 72 bytes.";
  }

  return { errors, values: { name, email, phone, password } };
}
