"use strict";

const express = require("express");

const router = express.Router();

const {
  getProducts,
  getProductDetail,
} = require("../controllers/productController");

const {
  productIdValidator,
  productQueryValidator,
} = require("../validators/productValidator");

const handleValidationError = require("../middlewares/validationError");

router.get("/", productQueryValidator(), handleValidationError, getProducts);

router.get(
  "/:id",
  productIdValidator(),
  handleValidationError,
  getProductDetail
);

module.exports = router;
