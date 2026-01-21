const express = require("express");
const router = express.Router();

const { getUsers, createUser } = require("../controllers/usersController");

/**
 * API Routes (feature/api-endpoints)
 */

// Health check
router.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Users endpoints
router.get("/users", getUsers);
router.post("/users", createUser);

module.exports = router;
