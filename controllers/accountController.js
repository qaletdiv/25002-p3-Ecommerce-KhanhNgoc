"use strict";

const { User, Order } = require("../models");

exports.getAccount = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login?redirect=/account");
    }

    const user = await User.findByPk(req.session.user.id);

    if (!user) {
      return req.session.destroy(() => {
        res.redirect("/login");
      });
    }

    const orders = await Order.findAll({
      where: {
        user_id: user.id,
      },
      order: [["created_at", "DESC"]],
    });

    return res.render("account/profile", {
      title: "My Account",
      user,
      orders,
    });
  } catch (error) {
    next(error);
  }
};
