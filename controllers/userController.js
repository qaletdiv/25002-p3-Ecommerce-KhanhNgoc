"use strict";

const { User } = require("../models");

exports.getMe = async (req, res, next) => {
  try {
    // Kiem tra dang nhap
    if (!req.session.user) {
      return res.redirect("/login");
    }

    // Lay user hien tai
    const user = await User.findByPk(req.session.user.id);

    // User khong ton tai
    if (!user) {
      req.session.destroy(() => {});
      return res.redirect("/login");
    }

    // Render profile
    return res.render("account/profile", {
      title: "My Account",
      user,
    });
  } catch (error) {
    next(error);
  }
};
