const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const path = require("path");
require("dotenv").config();

const routes = require("./routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

/* Request Logger */
app.use(morgan("dev"));

/* Security Headers */
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

/* CORS */
app.use(cors());

/* Body Parser */
app.use(express.json());

/* Static Uploads */
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

/* Global Rate Limiter */
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

/* Auth Rate Limiter */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many login/register attempts. Please try again later.",
  },
});

/* Forgot Password Rate Limiter */
const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many password reset requests. Please wait a few minutes and try again.",
  },
});

app.use(globalLimiter);

app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);
app.use("/api/auth/forgot-password", forgotPasswordLimiter);

/* API Routes */
app.use("/api", routes);

/* Root Route */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Kafi's World API is running successfully",
  });
});

/* 404 Handler */
app.use((req, res, next) => {
  const err = new Error(`Not Found - ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

/* Central Error Handler */
app.use(errorMiddleware);

module.exports = app;