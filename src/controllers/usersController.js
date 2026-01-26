// src/controllers/usersController.js

/**
 * Controller for user-related API logic
 */

const getUsers = (req, res) => {
  res.json({
    message: "Users retrieved successfully",
    users: [],
  });
};

const createUser = (req, res) => {
  const { username } = req.body;

  res.status(201).json({
    message: "User created successfully",
    user: { username },
  });
};

module.exports = {
  getUsers,
  createUser,
};
