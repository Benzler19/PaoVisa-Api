require("dotenv").config();
const express = require("express");
const app = express();
const pool = require("./db");
const jwt = require("jsonwebtoken");
const moment = require("moment");
const bcrypt = require("bcrypt");
var cors = require("cors");
const { json } = require("express");
//const multer = require("multer");
const route = require("./routing/route");
const listenPort = 5005;
app.use(express.json());
app.use(cors());

module.exports = (app) => {
    const publicDir = require('path').join(__dirname, '../public/')

    app.use((req, res, next) => {
        const origin = req.get('origin')

        res.header('Access-Control-Allow-Origin', origin)
        res.header('Access-Control-Allow-Credentials', true)
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
        res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control, Pragma')
        res.header(
            'Access-Control-Allow-Headers',
            'x-access-token, school_table_uuid, Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control, Pragma, check_school_table_uuid, check_academic_year_table_uuid, check_year_term')

        req.method === 'OPTIONS' ? res.sendStatus(204) : next()
    })

    app.use(require('./databases'))
    app.use(require('./responseFormat'))

    app.use(express.static(publicDir))
    app.use(express.json({ limit: '50mb', extended: true }))
    app.use(express.urlencoded({ limit: '50mb', extended: true }))
}
// const corsOptions = {
//   origin: 'http://183.88.214.11:6985',
//   methods: 'GET, POST, PUT, DELETE',
// };
// const corsOptions = {
//   origin: '*',
//   methods: 'GET, POST, PUT, DELETE',
// };

// app.use(cors(corsOptions));
// app.options('*', cors(corsOptions));

app.use(route);

app.use((req, res, next) => {
  // const origin = req.get('origin')
  // console.log("origin",origin);
  res.setHeader('Access-Control-Allow-Origin', '*'); 
  res.setHeader('Access-Control-Allow-Methods',  'GET, POST, PUT, DELETE');

  next();
});

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.listen(listenPort, () => {
  console.log(`Server is listerning on port ${listenPort}`);
});

module.exports = app;
