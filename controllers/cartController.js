"use strict";

const { Cart, CartItem, Product, ProductImage } = require("../models");

exports.getCart = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login?redirect=/cart");
    }
    // Sau khi kiem tra user id, thi tim cart
    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },

      include: [
        {
          model: CartItem,
          as: "items",
          // Code long nhau vi lay cart, cartitem, product, roi image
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

    if (!cart) {
      return res.render("cart/index", {
        title: "Shopping Cart",
        cart: null,
        items: [],
        total: 0,
      });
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

    return res.render("cart/index", {
      title: "Shopping Cart",
      cart,
      items,
      total,
    });
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({
        success: false,
        message: "Please login first.",
      });
    }

    const { product_id, quantity = 1 } = req.body;

    // Kiem tra so luong
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity.",
      });
    }

    // Kiem tra san pham
    const product = await Product.findOne({
      where: {
        id: product_id,
        status: "active",
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (product.stock <= 0) {
      return res.status(400).json({
        success: false,
        message: "Product is out of stock.",
      });
    }

    if (newQuantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Not enough stock.",
      });
    }
    // Kiem tra CART cua USER( da biet)
    let cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    if (!cart) {
      cart = await Cart.create({
        user_id: req.session.user.id,
      });
    }

    const existingItem = await CartItem.findOne({
      where: {
        cart_id: cart.id,
        product_id: product.id,
      },
    });

    if (existingItem) {
      const totalQuantity = Number(existingItem.quantity) + newQuantity;

      if (totalQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Not enough stock.",
        });
      }

      existingItem.quantity = totalQuantity;

      await existingItem.save();
    } else {
      // Kiem tra Product da co trong Cart chua
      await CartItem.create({
        cart_id: cart.id,
        product_id: product.id,
        quantity: newQuantity,
      });
    }

    const cartItems = await CartItem.findAll({
      where: {
        cart_id: cart.id,
      },
    });

    const cartCount = cartItems.reduce((sum, item) => {
      return sum + Number(item.quantity);
    }, 0);

    return res.json({
      success: true,
      message: "Product added to cart.",
      cartCount,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login");
    }

    const { cart_item_id, quantity } = req.body;

    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return res.status(400).send("Invalid quantity.");
    }

    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    if (!cart) {
      return res.status(404).send("Cart not found.");
    }

    const item = await CartItem.findOne({
      where: {
        id: cart_item_id,
        cart_id: cart.id,
      },

      include: [
        {
          model: Product,
          as: "product",
        },
      ],
    });

    if (!item) {
      return res.status(404).send("Cart item not found.");
    }

    if (newQuantity > item.product.stock) {
      return res.status(400).send("Quantity exceeds available stock.");
    }

    item.quantity = newQuantity;

    await item.save();

    return res.redirect("/cart");
  } catch (error) {
    next(error);
  }
};

exports.removeCartItem = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect("/login");
    }

    const { cart_item_id } = req.body;

    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    if (!cart) {
      return res.status(404).send("Cart not found.");
    }

    const item = await CartItem.findOne({
      where: {
        id: cart_item_id,
        cart_id: cart.id,
      },
    });

    if (!item) {
      return res.status(404).send("Cart item not found.");
    }

    await item.destroy();

    return res.redirect("/cart");
  } catch (error) {
    next(error);
  }
};
