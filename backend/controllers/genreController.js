"use strict";

const { Genre } = require("../models");

exports.getGenres = async (req, res, next) => {
  try {
    const genres = await Genre.findAll();

    res.status(200).json(genres);
  } catch (error) {
    next(error);
  }
};

exports.createGenre = async (req, res, next) => {
  try {
    const genre = await Genre.create(req.body);

    res.status(201).json(genre);
  } catch (error) {
    next(error);
  }
};
