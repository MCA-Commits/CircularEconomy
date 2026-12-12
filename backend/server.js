import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import MongoStore from "connect-mongo";
import session from "express-session";
import helmet from "helmet";
import mongoose from "mongoose";
import { authRouter } from "./routes/auth.js";

dotenv.config();

const port = Number(process.env.PORT || 5000);
const mongoUri = process.env.MONGODB_URI;
const sessionSecret = process.env.SESSION_SECRET;
const frontendOrigin = process.env.FRONTEND_ORIGIN;
const production = process.env.NODE_ENV === "production";
const sessionMaxAge = 7 * 24 * 60 * 60 * 1000;

function validateConfiguration() {
  if (!mongoUri) throw new Error("MONGODB_URI is required.");
  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }
  if (!frontendOrigin) throw new Error("FRONTEND_ORIGIN is required.");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }
  new URL(frontendOrigin);
}

async function startServer() {
  validateConfiguration();
  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });

  const app = express();
  if (production) app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: frontendOrigin,
      credentials: true,
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type"],
    }),
  );
  app.use(express.json({ limit: "10kb" }));
  app.use(
    session({
      name: "recircle.sid",
      secret: sessionSecret,
      store: MongoStore.create({
        mongoUrl,
        collectionName: "sessions",
        ttl: sessionMaxAge / 1000,
      }),
      resave: false,
      saveUninitialized: false,
      rolling: true,
      cookie: {
        httpOnly: true,
        secure: production,
        sameSite: "lax",
        maxAge: sessionMaxAge,
        path: "/",
      },
    }),
  );

  app.get("/api/health", (req, res) => {
    res.set("Cache-Control", "no-store").json({ status: "ok" });
  });
  app.use("/api/auth", authRouter);
  app.use("/api", (req, res) => {
    res.status(404).json({ message: "API endpoint not found." });
  });
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === "entity.parse.failed") {
      return res.status(400).json({ message: "Request body must contain valid JSON." });
    }
    if (error.type === "entity.too.large") {
      return res.status(413).json({ message: "Request body is too large." });
    }
    console.error("API request failed:", error);
    return res.status(500).json({ message: "An unexpected server error occurred." });
  });

  const server = app.listen(port, "127.0.0.1", () => {
    console.log(`ReCircle API listening on http://127.0.0.1:${port}`);
  });

  const shutdown = () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

startServer().catch((error) => {
  console.error("Unable to start ReCircle API:", error.message);
  process.exitCode = 1;
});
