const { Sequelize } = require("sequelize");
const path = require("path");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../database.sqlite"), // SQLite file
});

const Form = require("./form.model")(sequelize);

module.exports = { sequelize, Form };
