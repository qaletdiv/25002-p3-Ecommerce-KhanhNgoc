"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Genre extends Model {
    static associate(models) {
      Genre.belongsToMany(models.Movie, {
        through: models.MovieGenre,
        foreignKey: "genre_id",
        otherKey: "movie_id",
        as: "movies",
      });
    }
  }

  Genre.init(
    {
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
    },
    {
      sequelize,

      modelName: "Genre",

      tableName: "Genres",

      timestamps: false,
    }
  );

  return Genre;
};
