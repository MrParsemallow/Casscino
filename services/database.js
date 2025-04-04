require('dotenv').config();
const mysql = require('mysql2');

const config = mysql.createConnection({
    host: 'atp.fhstp.ac.at',
    port: 8007,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: "cc241036"
});

config.connect(function(err) {
    if (err) throw err;
    console.log("Connected!");
});

module.exports = {config}

// cloudinaryConfig.js===========================
const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = cloudinary;