const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");

const userrouter = express.Router();


userrouter.post("/signup", registerUser);
userrouter.post("/login", loginUser);

module.exports = userrouter;
