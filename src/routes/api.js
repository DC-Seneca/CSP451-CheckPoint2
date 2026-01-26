const express = require("express");
const router = express.Router();

// Temporary placeholder route
router.get("/status", (req, res) => {
  res.json({ status: "API is running" });
});

module.exports = { router };

