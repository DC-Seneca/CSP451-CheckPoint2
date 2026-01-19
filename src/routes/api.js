const express = require("express");
const router = express.Router();

/**
 * GET /api/health
 * Simple health check to prove the API is running
 */
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "csp451-api",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/users
 * Returns a demo list of users (mock data)
 */
router.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Test User", role: "student" },
    { id: 2, name: "Admin User", role: "admin" }
  ]);
});

/**
 * POST /api/login
 * Demo login endpoint (no real authentication)
 */
router.post("/login", (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required"
    });
  }

  res.json({
    message: "Login request received",
    email
  });
});

module.exports = { router };
