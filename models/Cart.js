"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Cart extends Model {
    static associate(models) {
      Cart.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });

      Cart.hasMany(models.CartItem, {
        foreignKey: "cart_id",
        as: "items",
      });
    }
  }

  Cart.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true, // Mot user tuong ung voi mot cart
      },
    },
    {
      sequelize,
      modelName: "Cart",
      tableName: "Carts",
      timestamps: false,
    }
  );

  return Cart;
};
