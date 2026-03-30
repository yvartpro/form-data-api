const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Form", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    message: DataTypes.TEXT, // optional field for your form
  });
};
