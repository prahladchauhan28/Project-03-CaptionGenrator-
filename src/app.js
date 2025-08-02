const express = require("express");
require("dotenv").config();
const authRoutes = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const postsRoutes = require("./routes/post.routes");

const app = express();
app.use(cookieParser());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postsRoutes);

module.exports = app;
