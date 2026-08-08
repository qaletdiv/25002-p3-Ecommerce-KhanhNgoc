"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ProductImage extends Model {
    static associate(models) {
      ProductImage.belongsTo(models.Product, {
        foreignKey: "product_id",

        as: "product",
      });
    }
  }

  ProductImage.init(
    {
      product_id: {
        type: DataTypes.INTEGER,

        allowNull: false,
      },

      image_url: {
        type: DataTypes.TEXT,

        allowNull: false,
      },

      is_main: {
        type: DataTypes.BOOLEAN,

        defaultValue: false,
      },
    },

    {
      sequelize,

      modelName: "ProductImage",

      tableName: "ProductImages",

      timestamps: false,
    }
  );

  return ProductImage;
};
