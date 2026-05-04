<<<<<<< HEAD
require('dotenv').config();
require("./db/mongoose");

const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const axios = require("axios");

const courseRouter = require("./routes/course");
const divisionalDataRouter = require("./routes/divisionalData");
const referenceRouter = require("./routes/reference");

let corsOptions;

if (process.env.NODE_ENV === 'production') {
    corsOptions = {
        origin: [
            'https://timetable.viaplanner.ca'
        ],
        optionsSuccessStatus: 200
    }
} else if (process.env.NODE_ENV === 'development') {
    corsOptions = {
        origin: true,
        optionsSuccessStatus: 200
    }
}

const app = express();

app.use(cors(corsOptions));
app.set('trust proxy', 1);
app.use(express.json());

app.use(courseRouter);
app.use(divisionalDataRouter);
app.use(referenceRouter);

const port = process.env.PORT || 3000;

const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 100 // Limit each IP to 100 requests per 10 minutes (6 seconds / request)
});

if (process.env.NODE_ENV === 'production') {
    app.use((req, res, next) => {
        if (req.header('x-forwarded-proto') !== 'https')
            res.redirect(`https://${req.header('host')}${req.url}`);
        else
            next();
    });
}

app.get("/", cors(), (req, res) => {
    res.redirect('https://docs.viaplanner.ca/course-api/');
});

app.get('/health', cors(), (req, res) => {
    res.json({
        status: 'OK',
        message: 'VIA Course API is running',
        timestamp: new Date().toISOString(),
        version: '1.1.1'
    })
=======
require("./db/mongoose")
const express = require("express")
const courseRouter = require("./routes/course")
const rateLimit = require("express-rate-limit");
const cors = require("cors")
const axios = require("axios")
const app = express()
const port = process.env.PORT || 3000

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per 15 minutes, so 9 requests per seconds
});

app.set('trust proxy', 1);

app.use(express.json()) // parse request as json
app.use(courseRouter)

if (process.env.NODE_ENV === 'production') {
    app.use((req, res, next) => {
        if (req.header('x-forwarded-proto') !== 'https')
            res.redirect(`https://${req.header('host')}${req.url}`)
        else
            next()
    })
}


app.get("/", cors(), (req, res) => {
    res.redirect('https://docs.viaplanner.ca/course-api/');
>>>>>>> upstream/master
})

app.get("/status/timetable", [cors(), limiter], async (req, res) => {
    try {
<<<<<<< HEAD
        await axios.get("https://timetable.viaplanner.ca");
=======
        await axios.get("https://timetable.viaplanner.ca")
>>>>>>> upstream/master
        res.send({
            schemaVersion: 1,
            label: "Status",
            message: "up",
            color: "success"
<<<<<<< HEAD
        });
=======
        })
>>>>>>> upstream/master
    } catch (e) {
        res.send({
            schemaVersion: 1,
            label: "Status",
            message: "down",
            color: "critical",
<<<<<<< HEAD
        });
    }
});
=======
        })
    }
})

app.get("*", cors(), (req, res) => {
    res.redirect('https://docs.viaplanner.ca/course-api/');
})
>>>>>>> upstream/master

app.listen(port, () => {
    console.log(`Server is up and running on port ${port}`)
})