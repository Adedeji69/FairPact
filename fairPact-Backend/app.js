const express = require("express");
const path = require('path');
const mongoose = require('mongoose');
const { error } = require("console");
const cors = require('cors')
require("dotenv").config();


const Connect = require('./DbConfig/Db.connect');



const userrouter = require("./routes/userRoutes");
const partnerrouter = require("./routes/partnerRoutes");

const app = express();

app.use(cors({
origin: "http://localhost:5173",
}));
app.set("view engine", "ejs")

app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use("/users", userrouter);
app.use('/partners', partnerrouter);


// app.get("/", ( req, res ) => {
//     res.send("<h1>My First App</h1>")
// });


// app.get("/:id", ( req, res ) => {
//     res.send(`user id found: <p style="color: red;">${req.params.id}</p>`)
// });


// app.get("/search", (req, res) => {
// res.send(`Results for: ${req.query.q}`);
// });

app.get("/", ( req, res) => {
    res.render("otp", {name: "dan", role: "user"})
});


// app.post("/users", async (req, res) => {
//     try {
//         const { firstName, lastName, email, phone, password, confirmPassword } = req.body;
//         if (password !== confirmPassword) {
//             return res.status(400).send("Passwords do not match");
//         }
//         const newUser = await User.create({
//             firstName,
//             lastName,
//             email,
//             phone,
//             password
//         });
//         res.status(201).send(newUser);

//     } catch (error) {
//         res.status(500).send("Error creating user: " + error.message);
//     }
// });

app.post('/partner', async (req,res) => {
    try {
        const { partnerType, fullName, companyName, email, phone, state, city, password, confirmPassword } = req.body;
        if (password !== confirmPassword) {
            return res.status(400).send("Passwords do not match");
        }

        const newPartner = await Partner.create({
            partnerType,
            fullName,
            companyName,
            email,
            phone,
            state,
            city,
            password,
            confirmPassword
        });
        res.status(201).send(newPartner);
    }catch (error) {
    res.status(500).send("Error creating partner: " + error.message);
}
})



Connect();

//define port
const PORT = 5000;

//Start server
app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);   
});