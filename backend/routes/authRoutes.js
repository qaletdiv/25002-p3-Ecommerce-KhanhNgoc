const express = require("express");
const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidators");
const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");
const handleValidationError = require("../middlewares/validationError");
const authenticateToken = require("../middlewares/authMiddleware");
const router = express.Router();

router.post(
  "/register",

  registerValidator(),
  handleValidationError,
  register
);

router.post("/login", loginValidator(), handleValidationError, login);

router.get("/profile", authenticateToken, getProfile);

module.exports = router;
