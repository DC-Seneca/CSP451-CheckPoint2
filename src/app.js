const connectDatabase = require('./db/database');
const express = require("express");
// testing
// line 2
// line 3
// line 4
// line 5
// line 6
// line 7
// line 8
// line 9
// line 10
// line 11
// line 12
// line 13
// line 14
// line 15
// line 16
// line 17
// line 18
// line 19
// line 20
// line 21
// line 22
// line 23
// line 24
// line 25
// line 26
// line 27
// line 28
// line 29
// line 30
// line 31
// line 32
// line 33
// line 34
// line 35
// line 36
// line 37
// line 38
// line 39
// line 40
// line 41
// line 42
// line 43
// line 44
// line 45
// line 46
// line 47
// line 48
// line 49
// line 50
const path = require("path");

const { router: apiRouter } = require("./routes/api");
const { router: viewRouter } = require("./routes/views");

const app = express();

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static frontend
app.use(express.static(path.join(__dirname, "..", "public")));

// Routes
app.use("/", viewRouter);
app.use("/api", apiRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// Error handler (keep simple for learning)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 3000;
connectDatabase();

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
// ================================
// Login Validation Feature
// ================================

// Sample users
const users = [
    { username: "alice", password: "12345" },
    { username: "bob", password: "abcde" }
];

// Function to validate login input
function validateLogin(username, password) {
    if (!username || !password) {
        console.log("Error: Username and password required");
        return false;
    }
    return true;
}

// Function to check credentials
function authenticate(username, password) {
    for (let user of users) {
        if (user.username === username && user.password === password) {
            console.log(`Success: Welcome ${username}!`);
            return true;
        }
    }
    console.log("Error: Invalid username or password");
    return false;
}

// Simulate login form submission
function loginFormSubmit(username, password) {
    console.log("Submitting login form...");
    if (validateLogin(username, password)) {
        authenticate(username, password);
    }
}

// Helper functions
function resetForm() {
    console.log("Login form reset!");
}

function displayWelcomeMessage(username) {
    console.log(`Welcome, ${username}, to the app!`);
}

// ================================
// Test the login feature
// ================================
loginFormSubmit("", "");              // Missing username & password
loginFormSubmit("alice", "");         // Missing password
loginFormSubmit("alice", "12345");    // Correct credentials
loginFormSubmit("bob", "wrongpass");  // Wrong password
loginFormSubmit("charlie", "123");    // Non-existing user
resetForm();
displayWelcomeMessage("Alice");
// More specific feedback helps users understand login failures
throw new Error("Login failed: username or password is incorrect");

