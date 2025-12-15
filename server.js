const express = require("express");
const mongoose = require("mongoose");
const quizRoutes = require("./routes/quiz");
const path = require("path");

const app = express();

require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));
app.set("view engine", "ejs");

mongoose.connect(process.env.MONGO_CONNECTION_STRING);

app.use('/', quizRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});