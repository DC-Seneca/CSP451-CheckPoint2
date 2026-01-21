// Controllers handle request logic and responses.
// Keeping logic here allows routes to stay simple and readable.

export function getUsers(req, res) {
  // Mock data is used so the API works without a database
  const users = [
    { id: 1, name: "Test User" },
    { id: 2, name: "Demo User" }
  ];

  res.json({
    success: true,
    count: users.length,
    users
  });
}

export function createUser(req, res) {
  const { name } = req.body;

  // Validation is handled here to keep routes thin
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Name is required"
    });
  }

  const newUser = {
    id: Date.now(),
    name
  };

  res.status(201).json({
    success: true,
    user: newUser
  });
}

