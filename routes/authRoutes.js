"use strict";

const express = require("express");

const router = express.Router();

const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidators");

const {
  showRegister,
  register,
  showLogin,
  login,
  logout,
  getProfile,
} = require("../controllers/authController");

const handleValidationError = require("../middlewares/validationError");

const authenticateToken = require("../middlewares/authMiddleware");

router.get("/register", showRegister);

router.post("/register", registerValidator(), handleValidationError, register);

router.get("/login", showLogin);

router.post("/login", loginValidator(), handleValidationError, login);

router.get("/logout", logout);

router.get("/profile", authenticateToken, getProfile);

module.exports = router;
