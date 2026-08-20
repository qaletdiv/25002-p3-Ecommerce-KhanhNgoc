"use strict";

const express = require("express");

const router = express.Router();

const {
  getCheckout,
  createOrder,
} = require("../controllers/checkoutController");

const { checkoutValidator } = require("../validators/checkoutValidators");

const handleValidationError = require("../middlewares/validationError");

router.get("/", getCheckout);

router.post("/", checkoutValidator(), handleValidationError, createOrder);

module.exports = router;
