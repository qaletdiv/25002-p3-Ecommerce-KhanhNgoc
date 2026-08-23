"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {
      Product.belongsTo(models.Category, {
        foreignKey: "category_id",
        as: "category",
      });
      // as la the hien muon show cai gi( tiep tuc) products--> Table category

      // Mot san pham co the xuat hien nhieu trong carts( users)
      Product.hasMany(models.CartItem, {
        foreignKey: "product_id",
        as: "cartItems",
      });

      Product.hasMany(models.ProductImage, {
        foreignKey: "product_id",
        as: "images",
      });

      Product.hasMany(models.ProductSpec, {
        foreignKey: "product_id",
        as: "specs",
      });
    }
  }

  Product.init(
    {
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },

      description: {
        type: DataTypes.TEXT,
      },

      stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },

      featured: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      status: {
        type: DataTypes.ENUM("active", "inactive"),
        defaultValue: "active",
      },
    },

    {
      sequelize,
      modelName: "Product",
      tableName: "Products",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Product;
};
