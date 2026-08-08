require('dotenv').config();
const express = require("express");
// const cors = require("cors");
const rateLimit = require("express-rate-limit");
const axios = require("axios");
const Course = require("./models/course");
const courseRouter = require("./routes/course");
const divisionalDataRouter = require("./routes/divisionalData");
const referenceRouter = require("./routes/reference");

// Note: Moved CORS options to AWS config, so commented this out since its not needed at the moment

// let corsOptions;

// if (process.env.NODE_ENV === 'production') {
//     corsOptions = {
//         origin: [
//             'https://api.viaplanner.net',
//             'https://viaplanner.net'
//         ],
//         optionsSuccessStatus: 200
//     }
// } else if (process.env.NODE_ENV === 'development') {
//     corsOptions = {
//         origin: true,
//         optionsSuccessStatus: 200
//     }
// }

const app = express();

// app.use(cors(corsOptions));
app.set('trust proxy', 1);
app.use(express.json());

app.use(courseRouter);
app.use(divisionalDataRouter);
app.use(referenceRouter);

const port = process.env.PORT || 3000;

const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    limit: 600
});

app.get('/health', /*cors(),*/ async (req, res) => {
    try {
        const latestCourse = await Course.findOne({}, { updatedAt: 1 }).sort({ updatedAt: -1 }).lean();

        res.json({
            status: 'OK',
            message: 'VIA Course API is running',
            timestamp: new Date().toISOString(),
            version: '2.0',
            lastSuccessfulCourseScrape: latestCourse?.updatedAt ?? null
        })
    } catch (error) {
        res.status(500).json({
            status: 'ERROR',
            message: 'Unable to load health status',
            timestamp: new Date().toISOString(),
            version: '2.0'
        })
    }
});

app.get("/status/timetable", [/*cors(),*/ limiter], async (req, res) => {
    try {
        await axios.get("https://viaplanner.net");
        res.send({
            schemaVersion: 1,
            label: "Status",
            message: "up",
            color: "success"
        });
    } catch (e) {
        res.send({
            schemaVersion: 1,
            label: "Status",
            message: "down",
            color: "critical",
        });
    }
});

module.exports = app;