"use strict";

const { Cart, CartItem } = require("../models");

const cartCountMiddleware = async (req, res, next) => {
  try {
    // Chua dang nhap
    if (!req.session.user) {
      res.locals.cartCount = 0;
      return next();
    }

    // Tim cart cua user
    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    // User chua co cart
    if (!cart) {
      res.locals.cartCount = 0;
      return next();
    }

    // Lay cac san pham trong cart
    const items = await CartItem.findAll({
      where: {
        cart_id: cart.id,
      },
    });

    // Tinh tong quantity
    const cartCount = items.reduce((total, item) => {
      return total + Number(item.quantity);
    }, 0);

    res.locals.cartCount = cartCount;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = cartCountMiddleware;
