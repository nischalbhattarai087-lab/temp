const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const pool = require("./config/db"); // initialize DB connection

// catch unhandled promise rejections and log them
process.on('unhandledRejection', (err) => {
  console.error('Unhandled promise rejection:', err);
});

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});