const nodemailer = require("nodemailer");
const ejs = require("ejs");
const path = require("path");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendEmail(to, subject, templateData) {
  try {
    console.log("Starting email process...");
    console.log("Email user exists:", !!process.env.EMAIL_USER);
    console.log("Email password exists:", !!process.env.EMAIL_PASS);

    const html = await ejs.renderFile(
      path.join(__dirname, "../views/otp.ejs"),
      templateData
    );

    console.log("EJS template rendered successfully");

    const info = await transporter.sendMail({
      from: `"FairPact" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log("Email sent:", info.messageId);

  } catch (error) {
    console.error("SEND EMAIL ERROR:", error);
    throw error;
  }
}

module.exports = sendEmail;