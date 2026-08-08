"use strict";

const { Category } = require("../models");

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      order: [["name", "ASC"]],
    });

    res.render("products/index", {
      title: "Products",
      categories,
    });
  } catch (error) {
    next(error);
  }
};
