"use strict";

const express = require("express");

const router = express.Router();

const { getOrderConfirmation } = require("../controllers/orderController");

router.get("/:id", getOrderConfirmation);

module.exports = router;
