"use strict";

const { body } = require("express-validator");

const updateProfileValidator = () => {
  return [
    body("full_name")
      .optional()

      .isLength({
        min: 2,
        max: 100,
      })

      .withMessage("Full name must be between 2 and 100 characters"),

    body("phone")
      .optional()

      .isMobilePhone()

      .withMessage("Invalid phone number"),
  ];
};

module.exports = {
  updateProfileValidator,
};
