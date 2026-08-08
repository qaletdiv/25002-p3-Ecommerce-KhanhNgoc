"use strict";

const { Product, ProductImage, Category, ProductSpec } = require("../models");
const { Op } = require("sequelize");

exports.getProducts = async (req, res, next) => {
  try {
    const { category_id = "", price = "", sort = "", page = 1 } = req.query;

    const categoryValue = String(category_id).trim();
    const priceValue = String(price).trim();
    const sortValue = String(sort).trim();

    const currentPage = Math.max(parseInt(page, 10) || 1, 1);

    const limit = 6;
    const offset = (currentPage - 1) * limit;

    const where = {
      status: "active",
    };

    if (categoryValue !== "") {
      where.category_id = Number(categoryValue);
    }

    if (priceValue === "under30") {
      where.price = {
        [Op.lt]: 30,
      };
    }

    if (priceValue === "30to50") {
      where.price = {
        [Op.gte]: 30,
        [Op.lt]: 50,
      };
    }

    if (priceValue === "50to100") {
      where.price = {
        [Op.gte]: 50,
        [Op.lt]: 100,
      };
    }

    if (priceValue === "over100") {
      where.price = {
        [Op.gte]: 100,
      };
    }

    let order = [["id", "ASC"]];

    if (sortValue === "price_asc") {
      order = [["price", "ASC"]];
    }

    if (sortValue === "price_desc") {
      order = [["price", "DESC"]];
    }

    if (sortValue === "name") {
      order = [["name", "ASC"]];
    }

    const { count, rows: products } = await Product.findAndCountAll({
      where,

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
        {
          model: ProductSpec,
          as: "specs",
          required: false,
        },
      ],

      order,

      limit,
      offset,

      distinct: true,
    });

    const total = count;
    const totalPages = Math.ceil(total / limit);

    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }

    const categories = await Category.findAll({
      order: [["name", "ASC"]],
    });

    return res.render("products/index", {
      title: "Shop Products",

      products,
      categories,

      total,
      page: currentPage,
      limit,
      totalPages,
      pageNumbers,

      filters: {
        category_id: categoryValue,
        price: priceValue,
        sort: sortValue,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductDetail = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findOne({
      where: {
        id,
        status: "active",
      },

      include: [
        {
          model: ProductImage,
          as: "images",
          required: false,
        },
        {
          model: Category,
          as: "category",
          required: false,
        },
        {
          model: ProductSpec,
          as: "specs",
          required: false,
        },
      ],
    });

    if (!product) {
      return res.status(404).render("errors/404", {
        title: "Product Not Found",
        message: "The product you are looking for does not exist.",
      });
    }

    const relatedProducts = await Product.findAll({
      where: {
        status: "active",

        category_id: product.category_id,

        id: {
          [Op.ne]: product.id,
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

      limit: 4,
    });

    return res.render("products/detail", {
      title: product.name,
      product,
      relatedProducts,
    });
  } catch (error) {
    next(error);
  }
};
