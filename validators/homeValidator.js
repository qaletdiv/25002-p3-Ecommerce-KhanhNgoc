"use strict";

const { query } = require("express-validator");

const homeSearchValidator = () => {
  return [
    query("search")
      .optional()

      .isString()

      .trim()

      .withMessage("Search keyword must be text"),
  ];
};

module.exports = {
  homeSearchValidator,
};
