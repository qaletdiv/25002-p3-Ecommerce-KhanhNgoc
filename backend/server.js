"use strict";

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");

const db = require("./models");

const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
const genreRoutes = require("./routes/genreRoutes");

const app = express();

const PORT = process.env.PORT || 4003;

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true })); // Day la chuc nnag neu trong truong hop su dung html form ma khong phai react

app.use(express.static("public"));

app.use(helmet());

// Rate
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests",
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", limiter);

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/movies", movieRoutes);

app.use("/api/genres", genreRoutes);

app.get("/", (req, res) => {
  res.send("Movie Booking API");
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

db.sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully.");

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection failed:", err);
  });
