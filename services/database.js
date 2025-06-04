// Load environment variables, allows us to read .env file
require('dotenv').config();

// Use mysql2 *promise* API
const mysql = require('mysql2/promise');

// Create a connection pool
//allows us to have more people on the site, and allows them to use the same DB connection more times instead of always loading it new, better performance
const pool = mysql.createPool({
    host: 'atp.fhstp.ac.at',
    port: 8007,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: 'cc241036',
    waitForConnections: true,
    connectionLimit: 10,   // max concurrent connections
    queueLimit: 0          // no limit on queued requests
});

// Optional: test connection on startup
pool.getConnection()
    .then(conn => {
        console.log("✅ Connected to MySQL via pool");
        conn.release();
    })
    .catch(err => {
        console.error("❌ DB connection error:", err.message);
    });

module.exports = pool; // ✅ export the pool directly

