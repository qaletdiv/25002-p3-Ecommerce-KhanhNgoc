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

router.get("/", getCart);

router.post("/add", addToCartValidator(), handleValidationError, addToCart);

router.post(
  "/update",
  updateCartValidator(),
  handleValidationError,
  updateCartItem
);

router.post(
  "/remove",
  removeCartValidator(),
  handleValidationError,
  removeCartItem
);

module.exports = router;
