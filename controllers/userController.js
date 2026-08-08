"use strict";

const { User } = require("../models");

exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.session.user.id);

    if (!user) {
      return res.redirect("/login");
    }

    res.render("account/profile", {
      title: "My Account",
      user,
    });
  } catch (error) {
    next(error);
  }
};
