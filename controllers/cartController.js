"use strict";

const { Cart, CartItem, Product, ProductImage } = require("../models");

// Lay gio hang
exports.getCart = async (req, res, next) => {
  try {
    // Kiem tra login
    if (!req.session.user) {
      return res.redirect("/login?redirect=/cart");
    }

    // Tim gio hang cua user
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

    // Neu user khong co cart
    if (!cart) {
      return res.render("cart/index", {
        title: "Shopping Cart",
        cart: null,
        items: [],
        total: 0,
      });
    }

    // Tinh tong gia tien
    const items = cart.items.map((item) => {
      const price = Number(item.product.price);
      const quantity = Number(item.quantity);

      return {
        ...item.toJSON(),
        subtotal: price * quantity,
      };
    });

    // Tinh tong tien
    const total = items.reduce((sum, item) => {
      return sum + item.subtotal;
    }, 0);

    // Render trang cart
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

// Them san pham vao gio hang
exports.addToCart = async (req, res, next) => {
  try {
    // Kiem tra login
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

    // Kiem tra ton kho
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

    // Tim gio hang cua user
    let cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    // Tao cart neu chua co
    if (!cart) {
      cart = await Cart.create({
        user_id: req.session.user.id,
      });
    }

    // Kiem tra san pham da co trong cart chua
    const existingItem = await CartItem.findOne({
      where: {
        cart_id: cart.id,
        product_id: product.id,
      },
    });

    // Neu da co thi cong them so luong
    if (existingItem) {
      const totalQuantity = Number(existingItem.quantity) + newQuantity;

      // Kiem tra ton kho sau khi cong
      if (totalQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Not enough stock.",
        });
      }

      existingItem.quantity = totalQuantity;

      await existingItem.save();
    }

    // Neu chua co thi tao cart item moi
    else {
      await CartItem.create({
        cart_id: cart.id,
        product_id: product.id,
        quantity: newQuantity,
      });
    }

    // Lay tong so luong san pham trong cart
    const cartItems = await CartItem.findAll({
      where: {
        cart_id: cart.id,
      },
    });

    const cartCount = cartItems.reduce((sum, item) => {
      return sum + Number(item.quantity);
    }, 0);

    // Tra ve JSON
    return res.json({
      success: true,
      message: "Product added to cart.",
      cartCount,
    });
  } catch (error) {
    next(error);
  }
};

// Cap nhat san pham trong gio hang
exports.updateCartItem = async (req, res, next) => {
  try {
    // Kiem tra login
    if (!req.session.user) {
      return res.redirect("/login");
    }

    const { cart_item_id, quantity } = req.body;

    // Kiem tra so luong
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return res.status(400).send("Invalid quantity.");
    }

    // Tim gio hang cua user
    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    if (!cart) {
      return res.status(404).send("Cart not found.");
    }

    // Tim cart item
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

    // Kiem tra ton kho
    if (newQuantity > item.product.stock) {
      return res.status(400).send("Quantity exceeds available stock.");
    }

    // Cap nhat so luong
    item.quantity = newQuantity;

    await item.save();

    // Quay lai trang cart
    return res.redirect("/cart");
  } catch (error) {
    next(error);
  }
};

// Xoa san pham khoi gio hang
exports.removeCartItem = async (req, res, next) => {
  try {
    // Kiem tra login
    if (!req.session.user) {
      return res.redirect("/login");
    }

    const { cart_item_id } = req.body;

    // Tim gio hang cua user
    const cart = await Cart.findOne({
      where: {
        user_id: req.session.user.id,
      },
    });

    if (!cart) {
      return res.status(404).send("Cart not found.");
    }

    // Tim cart item
    const item = await CartItem.findOne({
      where: {
        id: cart_item_id,
        cart_id: cart.id,
      },
    });

    if (!item) {
      return res.status(404).send("Cart item not found.");
    }

    // Xoa cart item
    await item.destroy();

    // Quay lai trang cart
    return res.redirect("/cart");
  } catch (error) {
    next(error);
  }
};
