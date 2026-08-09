"use strict";

const { body } = require("express-validator");

// Them san pham vao gio hang
const addToCartValidator = () => {
  return [
    body("product_id")
      .notEmpty()
      .withMessage("Product is required")
      .isInt({ min: 1 })
      .withMessage("Invalid product"),

    body("quantity")
      .notEmpty()
      .withMessage("Quantity is required")
      .isInt({ min: 1 })
      .withMessage("Quantity must be at least 1"),
  ];
};

// Cap nhat gio hang
const updateCartValidator = () => {
  return [
    body("cart_item_id")
      .notEmpty()
      .withMessage("Cart item is required")
      .isInt({ min: 1 })
      .withMessage("Invalid cart item"),

    body("quantity")
      .notEmpty()
      .withMessage("Quantity is required")
      .isInt({ min: 1 })
      .withMessage("Quantity must be at least 1"),
  ];
};

// Xoa san pham khoi gio hang
const removeCartValidator = () => {
  return [
    body("cart_item_id")
      .notEmpty()
      .withMessage("Cart item is required")
      .isInt({ min: 1 })
      .withMessage("Invalid cart item"),
  ];
};

module.exports = {
  addToCartValidator,
  updateCartValidator,
  removeCartValidator,
};
