const express = require("express");
const cors = require("cors");
const app = express();
const port = 5000;

// Importing data
const user = require("./data/user.json");
const leaderboard = require("./data/leaderboard.json");

// Middleware
app.use(cors());

// Routes
app.get("/api/user", (req, res) => {
  res.json(user);
});

app.get("/api/leaderboard", (req, res) => {
  res.json(leaderboard);
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
