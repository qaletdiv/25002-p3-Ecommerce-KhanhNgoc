"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ProductSpec extends Model {
    static associate(models) {
      ProductSpec.belongsTo(models.Product, {
        foreignKey: "product_id",
        as: "product",
      });
    }
  }

  ProductSpec.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      spec_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      spec_value: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,

      modelName: "ProductSpec",

      tableName: "ProductSpecs",

      timestamps: false,
    }
  );

  return ProductSpec;
};
