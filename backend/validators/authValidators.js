"use strict";

const { body } = require("express-validator");

const registerValidator = () => {
  return [
    body("full_name")
      .notEmpty()
      .withMessage("Full name is required")
      .isLength({ min: 2, max: 100 })
      .withMessage("Full name must be between 2 and 100 characters"),

    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email"),

    body("phone")
      .optional()
      .isMobilePhone()
      .withMessage("Invalid phone number"),

    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
  ];
};

const loginValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email"),

    body("password").notEmpty().withMessage("Password is required"),
  ];
};

module.exports = {
  registerValidator,
  loginValidator,
};
