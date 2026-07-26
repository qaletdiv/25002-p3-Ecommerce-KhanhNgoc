"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Movie extends Model {
    static associate(models) {
      Movie.belongsToMany(models.Genre, {
        through: models.MovieGenre,
        foreignKey: "movie_id",
        otherKey: "genre_id",
        as: "genres",
      });
    }
  }

  Movie.init(
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      synopsis: {
        type: DataTypes.TEXT,
      },

      duration: {
        type: DataTypes.INTEGER,
      },

      language: {
        type: DataTypes.STRING,
      },

      age_rating: {
        type: DataTypes.STRING(10),
      },

      director: {
        type: DataTypes.STRING,
      },

      actors: {
        type: DataTypes.TEXT,
      },

      trailer_url: {
        type: DataTypes.STRING,
      },

      poster_url: {
        type: DataTypes.STRING,
      },

      release_date: {
        type: DataTypes.DATEONLY,
      },

      status: {
        type: DataTypes.ENUM("coming_soon", "now_showing"),

        defaultValue: "coming_soon",
      },
    },
    {
      sequelize,

      modelName: "Movie",

      tableName: "Movies",

      timestamps: true,

      createdAt: "created_at",

      updatedAt: "updated_at",
    }
  );

  return Movie;
};
