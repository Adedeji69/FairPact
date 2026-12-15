const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        firstName: { type: String, required: true, trim: true, minLength: 3 },
        lastName: { type: String, required: true, trim: true, minLength: 3 },
        email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        },
        phone: { type: String, required: true, unique: true, trim: true },
        password: { type: String, required: true, minLength: 8},
        dob: { type: Date },
        state: { type: String, trim: true },
        city: { type: String, trim: true },
        gender: { type: String, enum: ["male", "female", "other"] },
        avatar: { type: String },
        role: {
        type: String,
        enum: ["user", "rider", "courier", "admin"],
        default: "user",
        },
    },
    { timestamps: true },
);

const User = mongoose.model("users", userSchema);

module.exports = User;
