"use strict";

const express = require("express");

const router = express.Router();

const {
  getMovies,
  getMovieById,
  updateMovie,
  createMovie,
  deleteMovie,
} = require("../controllers/movieController");

const authenticateToken = require("../middlewares/authMiddleware");

const authorizeRole = require("../middlewares/authorizeRole");

const handleValidationError = require("../middlewares/validationError");

const { movieValidator } = require("../validators/movieValidators");

// Public
router.get("/", getMovies);

router.get("/:id", getMovieById);

// Admin
router.post(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  movieValidator(),
  handleValidationError,
  createMovie
);

router.put(
  "/:id",
  authenticateToken,
  authorizeRole("admin"),
  movieValidator(),
  updateMovie
);

router.delete("/:id", authenticateToken, authorizeRole("admin"), deleteMovie);

module.exports = router;
