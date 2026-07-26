"use strict";

const { Movie, Genre } = require("../models");

exports.getMovies = async (req, res, next) => {
  try {
    const movies = await Movie.findAll({
      include: {
        model: Genre,
        as: "genres",
      },
    });

    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
};

exports.getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findByPk(req.params.id, {
      include: {
        model: Genre,
        as: "genres",
      },
    });

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
};

exports.createMovie = async (req, res, next) => {
  try {
    const movie = await Movie.create(req.body);

    res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
};

exports.updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    await movie.update(req.body);

    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
};

exports.deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    await movie.destroy();

    res.status(200).json({
      message: "Movie deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
