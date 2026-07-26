const express = require("express");

const router = express.Router();

const { getGenres, createGenre } = require("../controllers/genreController");

const authenticateToken = require("../middlewares/authMiddleware");

const authorizeRole = require("../middlewares/authorizeRole");

const handleValidationError = require("../middlewares/validationError");

const { genreValidator } = require("../validators/genreValidators");

// Public
router.get("/", getGenres);

// Admin
router.post(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  genreValidator(),
  handleValidationError,
  createGenre
);

module.exports = router;
