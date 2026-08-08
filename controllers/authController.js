"use strict";

const bcrypt = require("bcrypt");
const { User } = require("../models");

exports.showRegister = (req, res) => {
  res.render("auth/register", {
    title: "Register",
    error: null,
    success: null,
    old: {},
  });
};

exports.register = async (req, res, next) => {
  try {
    const { full_name, email, phone, password, confirm_password } = req.body;

    if (password !== confirm_password) {
      return res.render("auth/register", {
        title: "Register",
        error: "Passwords do not match.",
        success: null,
        old: req.body,
      });
    }

    const existedUser = await User.findOne({
      where: {
        email,
      },
    });

    if (existedUser) {
      return res.render("auth/register", {
        title: "Register",
        error: "Email already exists.",
        success: null,
        old: req.body,
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await User.create({
      full_name,
      email,
      phone,
      password: hashPassword,
    });

    req.session.success = "Registration successful! Please login.";

    return res.redirect("/login");
  } catch (error) {
    next(error);
  }
};

exports.showLogin = (req, res) => {
  const redirect = req.query.redirect || "/";

  const success = req.session.success || null;

  delete req.session.success;

  return res.render("auth/login", {
    title: "Login",
    error: null,
    success,
    redirect,
  });
};

exports.login = async (req, res, next) => {
  try {
    const { email, password, redirect } = req.body;

    const user = await User.scope("withPassword").findOne({
      where: {
        email,
      },
    });

    if (!user) {
      return res.render("auth/login", {
        title: "Login",
        error: "Invalid email or password.",
        success: null,
        redirect: redirect || "/",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.render("auth/login", {
        title: "Login",
        error: "Invalid email or password.",
        success: null,
        redirect: redirect || "/",
      });
    }

    req.session.user = {
      id: user.id,
      full_name: user.full_name,
      role: user.role,
    };

    return res.redirect(redirect || "/");
  } catch (error) {
    next(error);
  }
};

exports.logout = (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).send("Logout failed.");
    }

    return res.redirect("/");
  });
};

exports.getProfile = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login");
    }

    const user = await User.findByPk(req.session.user.id);

    if (!user) {
      req.session.destroy(() => {});
      return res.redirect("/login");
    }

    return res.render("account/profile", {
      title: "My Account",
      user,
    });
  } catch (error) {
    next(error);
  }
};
