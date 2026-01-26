const express = require("express");
const path = require("path");

const { router: apiRouter } = require("./routes/api");
const { router: viewRouter } = require("./routes/views");

const app = express();

// --------------------
// Body parsing
// --------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------------------
// Static frontend
// --------------------
app.use(express.static(path.join(__dirname, "..", "public")));

// --------------------
// User Authentication Logic
// --------------------
function validateLogin(email, password) {
  if (!email || !password) {
    return "Email and password are required";
  }

  if (!email.includes("@")) {
    return "Invalid email format";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  return null;
}

// Authentication endpoint
app.post("/api/login", (req, res) => {
  console.log("Login attempt received");

  const { email, password } = req.body;

  const error = validateLogin(email, password);
  if (error) {
    return res.status(400).json({ error });
  }

  res.json({ message: "Login validation successful" });
});

// --------------------
// Routes
// --------------------
app.use("/", viewRouter);
app.use("/api", apiRouter);

// --------------------
// 404 handler
// --------------------
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// --------------------
// Error handler
// --------------------
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// --------------------
// Server start
// --------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

