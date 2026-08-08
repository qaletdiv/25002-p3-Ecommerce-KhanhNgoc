"use strict";

const { query, param } = require("express-validator");

exports.productQueryValidator = () => {
  return [
    query("category_id")
      .optional({ values: "falsy" })
      .trim()
      .custom((value) => {
        if (value === "") {
          return true;
        }

        if (!/^\d+$/.test(value)) {
          throw new Error("Category ID must be a number");
        }

        if (Number(value) <= 0) {
          throw new Error("Category ID must be greater than 0");
        }

        return true;
      }),

    query("price")
      .optional({ values: "falsy" })
      .trim()
      .isIn(["under30", "30to50", "50to100", "over100"])
      .withMessage("Invalid price filter"),

    query("sort")
      .optional({ values: "falsy" })
      .trim()
      .isIn(["price_asc", "price_desc", "name"])
      .withMessage("Invalid sort option"),

    query("page")
      .optional({ values: "falsy" })
      .trim()
      .isInt({
        min: 1,
      })
      .withMessage("Page must be a positive integer"),
  ];
};

exports.productIdValidator = () => {
  return [
    param("id")
      .trim()
      .isInt({
        min: 1,
      })
      .withMessage("Product ID must be a positive integer"),
  ];
};
