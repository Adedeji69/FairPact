const express = require("express");
const {
  registerPartner,
  loginPartner,
  verifyPartnerOtp,
  resendPartnerOtp
} = require("../controllers/partnerController");

const partnerrouter = express.Router();

partnerrouter.post("/signup", registerPartner);
partnerrouter.post("/login", loginPartner);
partnerrouter.post("/verify-otp", verifyPartnerOtp);
partnerrouter.post("/resend-otp", resendPartnerOtp)

module.exports = partnerrouter;