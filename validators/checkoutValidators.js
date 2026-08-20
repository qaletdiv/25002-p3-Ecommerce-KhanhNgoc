"use strict";

const { body } = require("express-validator");

exports.checkoutValidator = () => [
  body("full_name")
    .trim()
    .notEmpty()
    .withMessage("Full name is required.")
    .isLength({ max: 100 })
    .withMessage("Full name must not exceed 100 characters."),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required.")
    .matches(/^[0-9+\-\s()]{8,20}$/)
    .withMessage("Invalid phone number."),

  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required.")
    .isLength({ max: 500 })
    .withMessage("Address must not exceed 500 characters."),
];
