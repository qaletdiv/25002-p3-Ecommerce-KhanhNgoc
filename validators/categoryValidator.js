"use strict";

const { param } = require("express-validator");

const categoryIdValidator = () => {
  return [
    param("id")
      .notEmpty()

      .withMessage("Category id is required")

      .isInt()

      .withMessage("Category id must be integer"),
  ];
};

module.exports = {
  categoryIdValidator,
};
