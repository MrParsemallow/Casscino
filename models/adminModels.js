// Import bcrypt to hash passwords if needed
const bcrypt = require("bcrypt");

// Import the promise-based MySQL pool (no .config)
const db = require('../services/database');

// Why db.execute => cause performance, safety and faster than .query
// async/ await cause readability, error handling, debugging
// the Brackets are use to only get the [0] when we get a second variable it would be the field [1]

/**
 * Get all admins from the database.
 * @returns {Promise<Array>} - List of admin user records
 */
async function getAdmins() {
    //getting all admin from that table
    const [admins] = await db.execute("SELECT * FROM casino_admin");
    return admins;
}


/**
 * Get all users from the casino_users table.
 * @returns {Promise<Array>} - List of all casino users
 */
async function getUsers() {
    const [users] = await db.execute("SELECT * FROM casino_users");
    return users;
}


/**
 * Get a single user by ID for editing.
 * @param {number} id - The user's ID
 * @returns {Promise<Object|null>} - The user or null if not found
 */
async function editUser(id) {
    const [user] = await db.execute("SELECT * FROM casino_users WHERE id=?", [id]);
    // Return the first row if exists, otherwise null, safety
    return user[0] || null;
}


/**
 * Add a new user to the database.
 * @param {string} username - The username
 * @param {string} status - The user's status (e.g., 'active')
 * @param {number} balance - Starting balance

 */
async function addUser(username, status, balance) {
    await db.execute("INSERT INTO casino_users (username, status, balance) VALUES (?, ?, ?)",[username, status, balance]);

}


/**
 * Delete a user from the database.
 * @param {number} id - The user's ID
 * @returns {Promise<Object>} - Result of the deletion
 */
async function deleteUser(id) {
    await db.execute("DELETE FROM casino_users WHERE id=?", [id]);

}


/**
 * Update an existing user's information.
 * Password is hashed if not already hashed.
 * @param {string} username
 * @param {string} email
 * @param {string} password - Already hashed password
 * @param {string} date_of_birth
 * @param {string} firstname
 * @param {string} lastname
 * @param {string} country
 * @param {number} vip_level
 * @param {number} balance
 * @param {number} id - User ID
 * @returns {Promise<Object>} - SQL result if successful
 */
async function updateUser(username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id) {
    // Hash password if it's not already hashed
    if (!isHashed(password)) {
        password = await bcrypt.hash(password, 10);
    }

    const [results] = await db.execute(
        "UPDATE casino_users SET username = ?, email = ?, password = ?, date_of_birth = ?, firstname = ?, lastname = ?, country = ?, vip_level = ?, balance = ? WHERE id = ?",
        [username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id]
    );

    // Ensure the update affected at least one row
    if (results.affectedRows === 0) {
        throw new Error("No rows were updated");
    }

    return results;
}


/**
 * Utility: Check if a password string is already hashed
 * @param {string} password
 * @returns {boolean}
 */
function isHashed(password) {
    // Check if the password starts with '$2' and is 60 characters long and return true if so, otherwise false
    return typeof password === 'string' && password.startsWith('$2') && password.length === 60;
}


// Export all admin-related DB functions
module.exports = {
    getUsers,
    getAdmins,
    addUser,
    deleteUser,
    editUser,
    updateUser
};
