import bcrypt from "bcryptjs";
import express from "express";
import rateLimit from "express-rate-limit";
import { User } from "../models/User.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import {
  normalizeEmail,
  validateLogin,
  validateRegistration,
} from "../utils/validation.js";

const router = express.Router();
const cookieName = "recircle.sid";
const sessionMaxAge = 7 * 24 * 60 * 60 * 1000;

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again in 15 minutes." },
});

router.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

function requireTrustedOrigin(req, res, next) {
  if (req.get("origin") !== process.env.FRONTEND_ORIGIN) {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }
  return next();
}

function regenerateSession(req) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => (error ? reject(error) : resolve()));
  });
}

function destroySession(req) {
  return new Promise((resolve, reject) => {
    req.session.destroy((error) => (error ? reject(error) : resolve()));
  });
}

function saveSession(req) {
  return new Promise((resolve, reject) => {
    req.session.save((error) => (error ? reject(error) : resolve()));
  });
}

function publicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone,
  };
}

router.post(
  "/register",
  authRateLimit,
  requireTrustedOrigin,
  asyncHandler(async (req, res) => {
    const { errors, values } = validateRegistration(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: "Please correct the highlighted fields.",
        errors,
      });
    }

    let user;
    try {
      user = await User.create(values);
    } catch (error) {
      if (error?.code === 11000) {
        return res.status(409).json({
          message: "An account with this email already exists.",
          errors: { email: "An account with this email already exists." },
        });
      }
      throw error;
    }

    await regenerateSession(req);
    req.session.userId = user._id.toString();
    req.session.cookie.maxAge = sessionMaxAge;
    await saveSession(req);

    return res.status(201).json({ user: publicUser(user) });
  }),
);

router.post(
  "/login",
  authRateLimit,
  requireTrustedOrigin,
  asyncHandler(async (req, res) => {
    const { errors, values } = validateLogin(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        message: "Please enter a valid email and password.",
        errors,
      });
    }

    const user = await User.findOne({ email: values.email }).select("+password");
    const passwordMatches =
      user && (await bcrypt.compare(values.password, user.password));
    if (!passwordMatches) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }

    await regenerateSession(req);
    req.session.userId = user._id.toString();
    req.session.cookie.maxAge = sessionMaxAge;
    await saveSession(req);

    return res.json({ user: publicUser(user) });
  }),
);

router.get(
  "/me",
  asyncHandler(async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "You are not signed in." });
    }

    const user = await User.findById(req.session.userId);
    if (!user) {
      await destroySession(req);
      res.clearCookie(cookieName, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      });
      return res.status(401).json({ message: "You are not signed in." });
    }

    return res.json({ user: publicUser(user) });
  }),
);

router.post(
  "/logout",
  requireTrustedOrigin,
  asyncHandler(async (req, res) => {
    await destroySession(req);
    res.clearCookie(cookieName, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
    return res.status(204).end();
  }),
);

export { cookieName, router as authRouter, sessionMaxAge };
