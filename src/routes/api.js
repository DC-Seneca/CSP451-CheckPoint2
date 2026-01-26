const express = require("express");
const router = express.Router();

const {
  getUsers,
  createUser,
} = require("../controllers/usersController");

// GET users
router.get("/users", getUsers);

// POST user
router.post("/users", createUser);

module.exports = { router };

