"use strict";
// luu y phai tra ve nut de pug thuc hien, khong duoc return
// sau do tach validation cho tung trang , checkout xu ly rieng ben controller, ko truc tiep duoc

const { validationResult } = require("express-validator");

const handleValidationError = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  const validationErrors = errors.array();

  console.log("Validation errors:", validationErrors);

  if (req.path === "/") {
    req.validationErrors = validationErrors;
    return next();
  }

  if (req.path === "/register") {
    const firstError = validationErrors[0]?.msg || "Validation failed.";

    return res.status(400).render("auth/register", {
      title: "Register",
      error: firstError,
      success: null,
      old: req.body,
    });
  }

  if (req.path === "/login") {
    const firstError = validationErrors[0]?.msg || "Validation failed.";

    return res.status(400).render("auth/login", {
      title: "Login",
      error: firstError,
      success: null,
      redirect: req.body?.redirect || "/",
    });
  }

  return res.status(400).redirect("back");
};

module.exports = handleValidationError;
