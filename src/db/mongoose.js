const mongoose = require("mongoose");

let conn = null;

const connectDB = async () => {
    if (conn && mongoose.connection.readyState === 1) return conn;

    const uri = process.env.NODE_ENV === 'development'
        ? process.env.MONGODB_LOCAL_URI
        : process.env.MONGODB_URI

    conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        maxPoolSize: 5,
        minPoolSize: 0,
        retryWrites: true,
        heartbeatFrequencyMS: 10000,
    });

    return conn;
};

module.exports = connectDB;