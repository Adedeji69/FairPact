const bcrypt = require("bcrypt");
const crypto = require("crypto");
const Partner = require("../models/partner");
const sendEmail = require("../utilis/sendEmail");

const generateOtp = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

const hashOtp = (otp) => {
  return crypto.createHash("sha256").update(otp).digest("hex");
};

const registerPartner = async (req, res) => {
  try {
    const {
      partnerType,
      fullName,
      companyName,
      email,
      phone,
      state,
      city,
      password,
      confirmPassword,
    } = req.body;

    if (!partnerType || !email || !phone || !password || !confirmPassword) {
      return res.status(400).send({
        error: "Please provide all required fields",
      });
    }

    if (!["individual", "company"].includes(partnerType)) {
      return res.status(400).send({
        error: "Invalid partner type",
      });
    }

    if (partnerType === "individual" && !fullName) {
      return res.status(400).send({
        error: "Full name is required",
      });
    }

    if (partnerType === "company" && !companyName) {
      return res.status(400).send({
        error: "Company name is required",
      });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .send({ error: "Password must be at least 8 characters" });
    }

    if (password !== confirmPassword) {
      return res.status(400).send({ error: "Passwords do not match" });
    }

    const otp = generateOtp();
    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    const hashedPassword = await bcrypt.hash(password, 10);

    const name = partnerType === "individual" ? fullName : companyName;

    const newPartner = await Partner.create({
      partnerType,
      fullName: partnerType === "individual" ? name : undefined,
      companyName: partnerType === "company" ? name : undefined,
      email,
      phone,
      state,
      city,
      password: hashedPassword,
      otp: otpHash,
      otpExpiry,
      isOtpVerified: false,
    });

    try {
      await sendEmail(email, "Fairpact Partner Signup Verification", {
        name,
        otp,
        expiresIn: 10,
      });
    } catch (emailError) {
      // Delete account if OTP email could not be sent
      await Partner.findByIdAndDelete(newPartner._id);

      return res.status(500).send({
        error: "Unable to send verification email. Please try again.",
      });
    }

    return res.status(201).send({
      message: "Partner registered successfully. OTP sent to your email.",
      email,
    });

    // res.status(201).send({ message: "Partner registered successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .send({ error: "Email or phone already registered" });
    }

    res.status(500).send("Error registering partner: " + error.message);
  }
};

const verifyPartnerOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).send({
        error: "Email and OTP are required",
      });
    }

    const partner = await Partner.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!partner) {
      return res.status(404).send({
        error: "Partner account not found",
      });
    }

    if (partner.isOtpVerified) {
      return res.status(400).send({
        error: "Account is already verified",
      });
    }

    if (!partner.otp || !partner.otpExpiry) {
      return res.status(400).send({
        error: "No active OTP found. Request a new OTP.",
      });
    }

    if (Date.now() > partner.otpExpiry.getTime()) {
      return res.status(400).send({
        error: "OTP has expired. Request a new OTP.",
      });
    }

    const hashedOtp = hashOtp(String(otp));

    if (hashedOtp !== partner.otp) {
      return res.status(400).send({
        error: "Invalid OTP",
      });
    }

    partner.isOtpVerified = true;
    partner.otp = undefined;
    partner.otpExpiry = undefined;

    await partner.save();

    return res.status(200).send({
      message: "Email verified successfully. You can now sign in.",
    });
  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).send({
      error: "Error verifying OTP",
    });
  }
};

// Resend OTP
const resendPartnerOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).send({
        error: "Email is required",
      });
    }

    const partner = await Partner.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!partner) {
      return res.status(404).send({
        error: "Partner account not found",
      });
    }

    if (partner.isOtpVerified) {
      return res.status(400).send({
        error: "Account is already verified",
      });
    }

    const otp = generateOtp();

    partner.otp = hashOtp(otp);
    partner.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await partner.save();

    try {
      await sendEmail(partner.email, "FairPact Partner Verification", {
        name: partner.fullName || partner.companyName,
        otp,
        expiresIn: 10,
      });
    } catch (emailError) {
      console.log("EMAIL ERROR:", emailError);

      await Partner.findByIdAndDelete(newPartner._id);

      return res.status(500).send({
        error: "Unable to send verification email. Please try again.",
      });
    }

    return res.status(200).send({
      message: "A new OTP has been sent to your email",
    });
  } catch (error) {
    console.error("Resend OTP error:", error);

    return res.status(500).send({
      error: "Error resending OTP",
    });
  }
};

const loginPartner = async (req, res) => {
  try {
    const { email, password } = req.body;

    const partner = await Partner.findOne({ email });
    // console.log("Partner found:", partner);

    if (!partner) {
      return res.status(401).send({ error: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, partner.password);

    if (!passwordMatches) {
      return res.status(401).send({ error: "Invalid email or password" });
    }

    if (!partner.isOtpVerified) {
      return res.status(403).send({ error: "Please verify your email first" });
    }

    res.status(200).send({
      message: "Login Successful",
      partner: {
        id: partner._id,
        email: partner.email,
        name: partner.fullName || partner.companyName,
      },
    });
  } catch (error) {
    console.log("partner login error:", error);
    res.status(500).send("An error occured: " + error.message);
  }
};

module.exports = {
  registerPartner,
  loginPartner,
  verifyPartnerOtp,
  resendPartnerOtp,
};
