// Controller functions are separated to keep route logic clean
// This makes the API easier to maintain and extend later

export function getUsers(req, res) {
  res.json({
    success: true,
    users: []
  });
}

export function createUser(req, res) {
  const user = req.body;

  res.status(201).json({
    success: true,
    user
  });
}

