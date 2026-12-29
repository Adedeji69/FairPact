require("dotenv").config();
const path = require("path");
const ejs = require("ejs");
const sendEmail = require("./utilis/sendEmail");


// async function run() {
//     try {
//         await sendEmail (
//             process.env.EMAIL_USER,
//             "FairPact Verification",
//             "<h2>it works</h2>"
//         );
//         console.log("Email Sent"); 
//     } catch (error) {
//         console.log("Email failed:", error.message);  
//     }
// }

async function run() {
    try {
        const html = await ejs.renderFile(
            path.join(__dirname, "views", "otp.ejs"),
        ) 
    } catch (error) {
        console.log("Email failed:", error.message);  
    }
}

run()