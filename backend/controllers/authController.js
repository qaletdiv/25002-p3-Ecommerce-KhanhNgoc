"use strict";

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { User } = require("../models");

// DANG KI
exports.register = async (req, res, next) => {
  try {
    const { full_name, email, phone, password } = req.body;

    const existedUser = await User.findOne({
      where: { email },
    });

    if (existedUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      full_name,
      email,
      phone,
      password: hashPassword,
    });

    res.status(201).json({
      message: "Register successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// DANG NHAP
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.scope("withPassword").findOne({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      message: "Login successfully",
      token,
    });
  } catch (error) {
    next(error);
  }
};

// XEM PROFILE
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
