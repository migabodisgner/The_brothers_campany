const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");


const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");


mongoose.connect("mongodb://127.0.0.1:27017/authSystem");


app.use("/", authRoutes);


app.listen(3000, () => console.log("Server running on port 3000"));