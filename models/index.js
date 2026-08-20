"use strict";

const { Sequelize } = require("sequelize");

const env = process.env.NODE_ENV || "development";

const config = require("../config/config")[env];

const db = {};

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

db.User = require("./User")(sequelize, Sequelize);

db.Category = require("./Category")(sequelize, Sequelize);

db.Product = require("./Product")(sequelize, Sequelize);

db.ProductImage = require("./ProductImage")(sequelize, Sequelize);

db.ProductSpec = require("./ProductSpec")(sequelize, Sequelize);

db.Cart = require("./Cart")(sequelize, Sequelize);

db.CartItem = require("./CartItem")(sequelize, Sequelize);

db.Order = require("./Order")(sequelize, Sequelize);

db.OrderItem = require("./OrderItem")(sequelize, Sequelize);

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;

db.Sequelize = Sequelize;

module.exports = db;
