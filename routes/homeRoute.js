"use strict";

const express = require("express");

const router = express.Router();

const { getFeaturedProducts } = require("../controllers/homeController");

router.get("/", getFeaturedProducts);

module.exports = router;
