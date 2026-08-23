"use strict";

const { Model } = require("sequelize");
// CartItem la bang trung gian giua (Cart) va (Products)
module.exports = (sequelize, DataTypes) => {
  class CartItem extends Model {
    static associate(models) {
      // Thuoc ve mot gio hang, va the hien san pham va so luong mua
      CartItem.belongsTo(models.Cart, {
        foreignKey: "cart_id",
        as: "cart",
      });
      // The hien cac thong tin khac trong (Product)
      CartItem.belongsTo(models.Product, {
        foreignKey: "product_id",
        as: "product",
      });
    }
  }

  CartItem.init(
    {
      cart_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,

        validate: {
          min: 1,
        },
      },
    },

    {
      sequelize,
      modelName: "CartItem",
      tableName: "CartItems",
      timestamps: false,
    }
  );

  return CartItem;
};
