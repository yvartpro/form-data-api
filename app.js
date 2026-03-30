const express = require("express");
require('dotenv').config()
const path = require("path");
const cors = require("cors");

const { sequelize } = require("./models");
const formRoutes = require("./routes/form.routes");

const app = express();
const PORT = process.env.PORT || 3002

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));
app.use("/api/forms", formRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// sync db and start server
sequelize.sync().then(() => {
  console.log("SQLite DB synced");
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
