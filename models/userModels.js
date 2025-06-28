// Import bcrypt to securely hash and compare passwords
const bcrypt = require("bcrypt");

// Import the promise-based MySQL pool from your database config
const db = require('../services/database'); // No `.config` here — using pool directly

/**
 * Get a user by ID from the 'casino_users' table.
 * @param {number} id - User ID
 * @returns {Object|null} - The user object or null if not found
 */
async function getUser(id) {
    const [rows] = await db.execute("SELECT * FROM casino_users WHERE id = ?", [id]);
    return rows[0] || null; // Return user or null if not found
}

async function getHistory(id) {
    const [history] = await db.execute("SELECT * FROM game_results WHERE player_id = ? ORDER BY created_at DESC LIMIT 3", [id]);
    return history;
}

async function getUserOverview(id) {
    const [rows] = await db.execute("SELECT * FROM casino_users WHERE id = ?", [id]);
    return rows[0] || null; // Return user or null if not found
}
async function getUserChat(id) {
    const [rows] = await db.execute("SELECT * FROM casino_users WHERE id = ?", [id]);
    return rows[0] || null; // Return user or null if not found
}

/**
 * Edit user details by ID.
 * @param {number} id - User ID
 * @param {...string} fields - User profile fields to update
 * @returns {Object} - SQL update result
 */
async function editUser(id, username, firstname, lastname, email, date_of_birth, country) {
    const [results] = await db.execute(
        "UPDATE casino_users SET username=?, firstname=?, lastname=?, email=?, date_of_birth=?, country=? WHERE id=?",
        [username, firstname, lastname, email, date_of_birth, country, id]
    );
    return results; // Return DB update result
}

/**
 * Register a new user with hashed password.
 * @param {...string} fields - User registration fields
 * @returns {number} - Inserted user ID
 */
async function registerUser(username, email, password, date_of_birth, country, firstname, lastname) {
    // Hash the password securely
    const hash = await bcrypt.hash(password, 10);

    // Insert new user into the database
    const [results] = await db.execute("INSERT INTO casino_users (username, email, password, date_of_birth, country, firstname, lastname, balance) VALUES (?, ?, ?, ?, ?, ?, ?,100)",
        [username, email, hash, date_of_birth, country, firstname, lastname]
    );

    return results.insertId; // Return new user's ID
}

/**
 * Delete a user from the database.
 * @param {number} id - User ID
 * @returns {Object} - SQL delete result
 */
async function deleteUser(id) {
    await db.execute("DELETE FROM casino_users WHERE id = ?", [id]);

}

/**
 * Save or update the profile picture for a user.
 * @param {number} id - User ID
 * @param {string} imageUrl - URL to the uploaded profile image
 * @returns {Object} - SQL update result
 */
async function saveProfilePicture(id, imageUrl) {
        await db.execute("UPDATE casino_users SET profile_picture=? WHERE id=?",[imageUrl, id]);

}

/**
 * Get a user's current balance from the 'users' table.
 * @param {number} userId - User ID
 * @returns {number|null} - User balance or null if not found
 */
async function getUserBalance(userId) {
    const [rows] = await db.execute('SELECT balance FROM casino_users WHERE id = ?', [userId]);
    //if there is something in the array on point 0 then it returns the balance of that object
    return rows[0] ? rows[0].balance : null;
}

/**
 * Update a user's balance in the database.
 * @param {number} userId - User ID
 * @param {number} newBalance - New balance to set
 */
async function updateUserBalance(userId, newBalance) {
    await db.execute('UPDATE casino_users SET balance = ? WHERE id = ?', [newBalance, userId]);
}

async function getStore(){
    const [product] = await db.execute("SELECT * FROM `casino_store`");
    return product;
}

async function addProductUser( userId, productId, productName) {
    // Insert new user into the database and the product
    await db.execute("INSERT INTO casino_productuser (userId, productId, productName) VALUES (?, ?, ?)",[userId, productId, productName]);

}

async function getProductIdByUser(userId) {
    // Get all products the user has bought from the store
    const [productsIDs] = await db.execute("SELECT productId FROM casino_productuser WHERE userId = ?", [userId]);
    return productsIDs;
}

async function getProducts(productId) {
    const [product] = await db.execute("SELECT * FROM casino_store WHERE id = ?", [productId]);
    return product[0];
}

async function updatePicstate(productId, productState) {

    await db.execute("UPDATE casino_store SET sold = ? WHERE id = ?", [productState,productId]);
}

// Export all model functions for use in controllers
module.exports = {
    getUser,
    editUser,
    registerUser,
    deleteUser,
    saveProfilePicture,
    getUserBalance,
    updateUserBalance,
    getUserOverview,
    getUserChat,
    getStore,
    addProductUser,
    updatePicstate,
    getHistory,
    getProductIdByUser,
    getProducts,
};
