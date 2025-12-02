const express = require("express");
const http = require("http");
const bodyParser = require("body-parser");
const session = require("express-session");
const dotenv = require("dotenv");
const jwt = require('jsonwebtoken');


const authRoutes = require("./routes/authRoutes");

const app = express();

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!process.env.JWT_SECRET) {
        throw new Error("Secret key is not defined in the environment variables.");
    }

const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(
  session({
    secret: process.env.JWT_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 2, // 2 jam
        httpOnly: true, // Meningkatkan keamanan
        secure: process.env.NODE_ENV === "development",
    }
  })
);

app.use("/", authRoutes);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Server is ready.\n\nSelamat Datang Admin iCoass!.\n');
});

module.exports = app;