// // dotenv node module uses process to access variables from the .env file
// require('dotenv').config();
//
// const mysql = require('mysql2');
//
// // configuration using mysql module
// // config data for database
// const config = mysql.createConnection({
//     host: 'atp.fhstp.ac.at',
//     port: 8007,
//     user: process.env.DB_USERNAME,
//     password: process.env.DB_PASSWORD,
//     database: 'cc241036'
// });
//
// // connect to the database using the config
// config.connect(function(err) {
//     if (err) throw err;
//     console.log("Connected!");
// });
//
// module.exports = {config}
//
