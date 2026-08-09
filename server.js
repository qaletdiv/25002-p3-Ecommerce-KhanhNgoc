"use strict";

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const path = require("path");

const db = require("./models");

// =======================================
// ROUTES
// =======================================

const homeRoutes = require("./routes/homeRoute");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");

// =======================================
// MIDDLEWARES
// =======================================

const errorHandleMiddleware = require("./middlewares/errorHandle");
const cartCountMiddleware = require("./middlewares/cartCount");

// =======================================
// APP
// =======================================

const app = express();

const PORT = process.env.PORT || 4003;

// =======================================
// PUG
// =======================================

app.set("view engine", "pug");

app.set("views", path.join(__dirname, "views"));

// =======================================
// SECURITY
// =======================================

app.use(helmet());

// =======================================
// BODY PARSER
// =======================================

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// =======================================
// STATIC FILES
// =======================================

app.use(express.static(path.join(__dirname, "public")));

// =======================================
// SESSION
// =======================================

app.use(
  session({
    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,
  })
);

// =======================================
// USER TO PUG
// =======================================

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;

  next();
});

// =======================================
// CART COUNT TO PUG
// =======================================

app.use(cartCountMiddleware);

// =======================================
// RATE LIMIT
// =======================================

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 100,
});

app.use(limiter);

// =======================================
// ROUTES
// =======================================

app.use("/", homeRoutes);

app.use("/products", productRoutes);

app.use("/", authRoutes);

app.use("/cart", cartRoutes);

// =======================================
// 404
// =======================================

app.use((req, res) => {
  res.status(404).render("404");
});

// =======================================
// ERROR HANDLER
// =======================================

app.use(errorHandleMiddleware);

// =======================================
// DATABASE
// =======================================

db.sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected.");

    app.listen(PORT, () => {
      console.log(`Server running http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection failed:", err);
  });
