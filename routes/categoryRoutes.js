"use strict";

const express = require("express");

const router = express.Router();

const { getCategories } = require("../controllers/categoryController");

const { categoryIdValidator } = require("../validators/categoryValidator");

const handleValidationError = require("../middlewares/validationError");

router.get(
  "/",

  getCategories
);

router.get(
  "/:id",

  categoryIdValidator(),

  handleValidationError,

  getCategories
);

module.exports = router;
