const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://mongo:27017/mydb");

app.get("/", (req, res) => {
  res.send("Hello from NodeJS Multi Container App");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
