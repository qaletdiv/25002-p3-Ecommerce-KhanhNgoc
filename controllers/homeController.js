"use strict";

const { Product, ProductImage, Category } = require("../models");
const { Op } = require("sequelize");

exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const { search = "" } = req.query;

    const searchKeyword = String(search).trim();

    if (searchKeyword === "") {
      const products = await Product.findAll({
        where: {
          status: "active",
          featured: true,
        },

        include: [
          {
            model: ProductImage,
            as: "images",
            where: {
              is_main: true,
            },
            required: false,
          },
          {
            model: Category,
            as: "category",
            required: false,
          },
        ],
        // Sap xep san pham theo thu tu tang dan, voi gioi han la 6
        order: [["id", "ASC"]],
        limit: 6,
      });

      return res.render("home/index", {
        title: "Home",
        products,
        search: "",
      });
    }

    const products = await Product.findAll({
      where: {
        status: "active",
        name: {
          [Op.like]: `%${searchKeyword}%`,
        },
      },

      include: [
        {
          model: ProductImage,
          as: "images",
          where: {
            is_main: true,
          },
          required: false,
        },
        {
          model: Category,
          as: "category",
          required: false,
        },
      ],

      order: [["id", "ASC"]],
    });

    return res.render("home/index", {
      title: "Search",
      products,
      search: searchKeyword,
    });
  } catch (error) {
    next(error);
  }
};
