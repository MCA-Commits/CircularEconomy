import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeEmail,
  validateLogin,
  validateRegistration,
} from "../utils/validation.js";

test("normalizes email addresses before account lookup", () => {
  assert.equal(normalizeEmail("  USER@example.com "), "user@example.com");
});

test("accepts valid login credentials", () => {
  const result = validateLogin({
    email: "user@example.com",
    password: "a-secure-password",
  });

  assert.deepEqual(result.errors, {});
  assert.equal(result.values.email, "user@example.com");
});

test("rejects malformed registration fields and oversized passwords", () => {
  const result = validateRegistration({
    name: "A",
    email: "not-an-email",
    phone: "123",
    password: "é".repeat(37),
  });

  assert.deepEqual(Object.keys(result.errors).sort(), [
    "email",
    "name",
    "password",
    "phone",
  ]);
});

test("returns validation errors for non-object request bodies", () => {
  assert.ok(Object.keys(validateLogin(null).errors).length > 0);
  assert.ok(Object.keys(validateRegistration(null).errors).length > 0);
});
