"use strict";

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const path = require("path");

const db = require("./models");

const homeRoutes = require("./routes/homeRoute");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const checkoutRoutes = require("./routes/checkoutRoutes");
const orderRoutes = require("./routes/orderRoutes");
const accountRoutes = require("./routes/accountRoutes");

const errorHandleMiddleware = require("./middlewares/errorHandle");
const cartCountMiddleware = require("./middlewares/cartCount");

const app = express();

const PORT = process.env.PORT || 4003;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use(cartCountMiddleware);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
});

app.use(limiter);

app.use("/", homeRoutes);

app.use("/products", productRoutes);

app.use("/", authRoutes);

app.use("/cart", cartRoutes);

app.use("/checkout", checkoutRoutes);

app.use("/confirm", orderRoutes);

app.use("/account", accountRoutes);

app.use((req, res) => {
  res.status(404).render("404");
});

app.use(errorHandleMiddleware);

// kiem tra ket noi database
db.sequelize
  .authenticate()
  .then(() => {
    console.log("ket noi db thanh cong");
  })
  .catch((err) => {
    console.log("khong the ket noi:", err);
  });

app.listen(PORT, () => {
  console.log(`Server Express dang chay tai <http://localhost:${PORT}> `);
});
