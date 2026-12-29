const mongoose = require("mongoose");

const partnerSchema = new mongoose.Schema({
    partnerType: { type: String, enum: ["individual", "company"], required: true },
    role: { type: String, default: "delivery_partner", immutable: true},
    fullName: { type: String, trim: true },
    companyName: { type: String, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minLength: 8, },
    state: { type: String, trim: true },
    city: { type: String, trim: true },
    gender: { type: String, enum: ["male", "female", "other"]},
    otp: { type: String},
    otpExpiry: { type: Date},
    isOtpVerified: { type: Boolean, default: false}, 
    avatar: {type: String}
    },
    { timestamps: true },
);




const Partner = mongoose.model("partners", partnerSchema);

module.exports = Partner;