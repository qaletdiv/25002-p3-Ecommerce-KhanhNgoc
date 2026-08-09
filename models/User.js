"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasOne(models.Cart, {
        foreignKey: "user_id",
        as: "cart",
      });

      User.hasMany(models.Order, {
        foreignKey: "user_id",
        as: "orders",
      });
    }
  }

  User.init(
    {
      full_name: {
        type: DataTypes.STRING(100),

        allowNull: false,
      },

      email: {
        type: DataTypes.STRING,

        allowNull: false,

        unique: true,

        validate: {
          isEmail: true,
        },
      },

      phone: {
        type: DataTypes.STRING(20),

        unique: true,
      },

      password: {
        type: DataTypes.STRING,

        allowNull: false,
      },

      role: {
        type: DataTypes.ENUM("customer", "admin"),

        defaultValue: "customer",
      },
    },

    {
      sequelize,

      modelName: "User",

      tableName: "Users",

      timestamps: true,

      createdAt: "created_at",

      updatedAt: "updated_at",

      defaultScope: {
        attributes: {
          exclude: ["password"],
        },
      },

      scopes: {
        withPassword: {
          attributes: {},
        },
      },
    }
  );

  return User;
};
