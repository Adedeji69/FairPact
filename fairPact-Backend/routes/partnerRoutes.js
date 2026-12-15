const express = require("express");
const { registerPartner, loginPartner } = require("../controllers/partnerController");

const partnerrouter = express.Router();


partnerrouter.post("/signup", registerPartner);
partnerrouter.post("/login", loginPartner);

module.exports = partnerrouter;
