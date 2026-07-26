"use strict";

const { body } = require("express-validator");

const movieValidator = () => {
  return [
    body("title").notEmpty().withMessage("Movie title is required"),

    body("duration")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Duration must be greater than 0"),

    body("language")
      .optional()
      .isString()
      .withMessage("Language must be string"),

    body("age_rating")
      .optional()
      .isIn(["P", "K", "C13", "C16", "C18"])
      .withMessage("Invalid age rating"),

    body("status")
      .optional()
      .isIn(["coming_soon", "now_showing"])
      .withMessage("Invalid movie status"),
  ];
};

module.exports = {
  movieValidator,
};
