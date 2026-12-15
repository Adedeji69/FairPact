const bcrypt = required("bcrypt");
const User = require("../models/users");

const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, password, confirmPassword } =
      req.body;

    if (password !== confirmPassword) {
      return res.status(400).send("Passwords do not match");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      firstName,
      lastName,
      email,
      phone,
      password: hashedPassword,
    });

    res.status(201).send({ message: "User registered successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).send("Email or phone already registered");
    }

    res.status(500).send("Error creating user: " + error.message);
  }
};



const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    console.log("User found:", user);
    console.log("Entered password:", password);

    if (!user) {
      return res.status(401).send({ error: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).send({ error: "invalid email or password" });
    }

    res.status(200).send({ message: "Login Successful", user });
  } catch (error) {
    res.status(500).send(" An error occured: " + error.message);
  }
};

module.exports = { registerUser, loginUser };
