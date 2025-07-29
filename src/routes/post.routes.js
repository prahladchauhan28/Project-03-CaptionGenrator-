const express = require("express");
const authMiddleware  = require("../middlewear/auth.middlewear");
const createPostController=require("../controller/post.controller")
const routes = express.Router();
const multer=require("multer");

const upload = multer({ storage: multer.memoryStorage() })



routes.post("/", 
    authMiddleware,
    upload.single("image"),
    createPostController);


module.exports=routes;