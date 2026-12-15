const bcrypt = required("bcrypt");
const Partner = require("../models/partner");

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

    if (!password) {
      return res.status(400).send({ error: "Password is required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).send({ error: "Passwords do not match" });
    }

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
    });

    res.status(201).send({ message: "Partner registered successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .send({ error: "Email or phone already registered" });
    }

    res.status(500).send("Error registering partner: " + error.message);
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

    res.status(200).send({ message: "Login Successful", partner });
  } catch (error) {
    res.status(500).send("An error occured: " + error.message);
  }
};

module.exports = { registerPartner, loginPartner };
