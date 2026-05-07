const mongoose = require("mongoose")
require('dotenv').config()

mongoose.connect(process.env.MONGODB_URL, {
    serverSelectionTimeoutMS: 25000,
    socketTimeoutMS: 45000,
    maxPoolSize: 50,
    minPoolSize: 10,
    retryWrites: true
}).catch(err => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
})
