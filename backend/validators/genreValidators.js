"use strict";

const { body } = require("express-validator");

const genreValidator = () => {
  return [
    body("name")
      .notEmpty()
      .withMessage("Genre name is required")

      .isLength({
        min: 2,
        max: 50,
      })
      .withMessage("Genre name must be between 2 and 50 characters"),
  ];
};

module.exports = {
  genreValidator,
};
