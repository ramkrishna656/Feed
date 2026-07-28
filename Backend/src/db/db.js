const mongoose = require("mongoose")

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Database connected successfully")
}

// use .env file for secure mongodb url
module.exports = connectDB

