"use strict";

const express = require("express");

const router = express.Router();

const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
} = require("../controllers/cartController");

const {
  addToCartValidator,
  updateCartValidator,
  removeCartValidator,
} = require("../validators/cartValidators");

const handleValidationError = require("../middlewares/validationError");

// Lay gio hang
router.get("/", getCart);

// Them san pham vao gio hang
router.post("/add", addToCartValidator(), handleValidationError, addToCart);

// Cap nhat san pham trong gio hang
router.post(
  "/update",
  updateCartValidator(),
  handleValidationError,
  updateCartItem
);

// Xoa san pham khoi gio hang
router.post(
  "/remove",
  removeCartValidator(),
  handleValidationError,
  removeCartItem
);

module.exports = router;
