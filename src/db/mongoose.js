require('dotenv').config();
const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URL, {
        serverSelectionTimeoutMS: 60000,
        socketTimeoutMS: 45000,
        maxPoolSize: 5,
        minPoolSize: 1,
        retryWrites: true
    });
};

module.exports = connectDB; 