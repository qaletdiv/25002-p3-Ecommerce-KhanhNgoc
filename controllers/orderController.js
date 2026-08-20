"use strict";

const { Order, OrderItem, Product } = require("../models");

exports.getOrderConfirmation = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login");
    }

    const order = await Order.findOne({
      where: {
        id: req.params.id,
        user_id: req.session.user.id,
      },

      include: [
        {
          model: OrderItem,
          as: "items",

          include: [
            {
              model: Product,
              as: "product",
            },
          ],
        },
      ],
    });

    if (!order) {
      return res.status(404).send("Order not found.");
    }

    const items = order.items.map((item) => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);

      return {
        ...item.toJSON(),
        subtotal: price * quantity,
      };
    });

    return res.render("order/success", {
      title: "Order Confirmation",
      order,
      items,
      total: Number(order.total_price),
    });
  } catch (error) {
    next(error);
  }
};
