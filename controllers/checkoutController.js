"use strict";

const {
  sequelize,
  Cart,
  CartItem,
  Product,
  ProductImage,
  Order,
  OrderItem,
} = require("../models");

exports.getCheckout = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login?redirect=/checkout");
    }

    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },

      include: [
        {
          model: CartItem,
          as: "items",

          include: [
            {
              model: Product,
              as: "product",

              include: [
                {
                  model: ProductImage,
                  as: "images",

                  where: {
                    is_main: true,
                  },

                  required: false,
                },
              ],
            },
          ],
        },
      ],
    });

    if (!cart || !cart.items || cart.items.length === 0) {
      return res.redirect("/cart");
    }

    const items = cart.items.map((item) => {
      const price = Number(item.product.price);
      const quantity = Number(item.quantity);

      return {
        ...item.toJSON(),
        subtotal: price * quantity,
      };
    });

    const total = items.reduce((sum, item) => {
      return sum + item.subtotal;
    }, 0);

    return res.render("order/checkout", {
      title: "Checkout",
      cart,
      items,
      total,
      user: req.session.user,
      errors: [],
    });
  } catch (error) {
    next(error);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login?redirect=/checkout");
    }

    const { full_name, phone, address } = req.body;

    if (req.validationErrors && req.validationErrors.length > 0) {
      console.log("Checkout validation errors:", req.validationErrors);

      const cart = await Cart.findOne({
        where: {
          user_id: req.session.user.id,
        },

        include: [
          {
            model: CartItem,
            as: "items",

            include: [
              {
                model: Product,
                as: "product",

                include: [
                  {
                    model: ProductImage,
                    as: "images",

                    where: {
                      is_main: true,
                    },

                    required: false,
                  },
                ],
              },
            ],
          },
        ],
      });

      if (!cart || !cart.items || cart.items.length === 0) {
        return res.redirect("/cart");
      }

      const items = cart.items.map((item) => {
        const price = Number(item.product.price);
        const quantity = Number(item.quantity);

        return {
          ...item.toJSON(),
          subtotal: price * quantity,
        };
      });

      const total = items.reduce((sum, item) => {
        return sum + item.subtotal;
      }, 0);

      return res.status(400).render("order/checkout", {
        title: "Checkout",

        cart,

        items,

        total,

        user: {
          ...req.session.user,
          full_name: full_name || "",
          phone: phone || "",
          address: address || "",
        },

        errors: req.validationErrors,
      });
    }

    const transaction = await sequelize.transaction();

    try {
      const cart = await Cart.findOne({
        where: {
          user_id: req.session.user.id,
        },

        include: [
          {
            model: CartItem,
            as: "items",

            include: [
              {
                model: Product,
                as: "product",
              },
            ],
          },
        ],

        transaction,
      });

      if (!cart || !cart.items || cart.items.length === 0) {
        await transaction.rollback();

        return res.redirect("/cart");
      }

      let total = 0;

      for (const item of cart.items) {
        const product = item.product;

        if (!product) {
          await transaction.rollback();

          return res
            .status(400)
            .send("One of the products is no longer available.");
        }

        if (product.status !== "active") {
          await transaction.rollback();

          return res
            .status(400)
            .send("One of the products is no longer available.");
        }

        if (Number(item.quantity) > Number(product.stock)) {
          await transaction.rollback();

          return res.status(400).send(`Not enough stock for ${product.name}.`);
        }

        total += Number(product.price) * Number(item.quantity);
      }

      const order = await Order.create(
        {
          user_id: req.session.user.id,
          full_name,
          phone,
          address,
          total_price: total,
          status: "Pending",
        },
        {
          transaction,
        }
      );

      for (const item of cart.items) {
        await OrderItem.create(
          {
            order_id: order.id,
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.product.price,
          },
          {
            transaction,
          }
        );

        await item.product.decrement("stock", {
          by: item.quantity,
          transaction,
        });
      }

      await CartItem.destroy({
        where: {
          cart_id: cart.id,
        },

        transaction,
      });

      await transaction.commit();

      return res.redirect(`/confirm/${order.id}`);
    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      throw error;
    }
  } catch (error) {
    next(error);
  }
};
