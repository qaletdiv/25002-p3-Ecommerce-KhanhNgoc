"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class MovieGenre extends Model {
    static associate(models) {}
  }

  MovieGenre.init(
    {
      movie_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      genre_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,

      modelName: "MovieGenre",

      tableName: "MovieGenres",

      timestamps: false,
    }
  );

  return MovieGenre;
};
