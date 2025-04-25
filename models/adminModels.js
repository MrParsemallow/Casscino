// Import bcrypt for hashing passwords
const bcrypt = require("bcrypt");

// Import database configuration
const db = require('../services/database').config;


/**
 * Retrieve all admins from the database
 */
let getAdmins = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM casino_admin", (err, users, fields) => {
        if(err){
            // Reject the promise if query fails
            reject(err);
        }
        else{
            // Resolve with the list of admin users
            resolve(users);
        }
    })
});


/**
 * Retrieve all users from the database
 */
let getUsers = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM casino_users", (err, users, fields) => {
        if(err){
            // Reject if there's a query error
            reject(err);
        }else{
            // Resolve with the user list
            resolve(users);
        }
    })
});


/**
 * Get a specific user by ID
 */
let editUser = (id) => new Promise((resolve, reject) => {
    db.query("SELECT * FROM casino_users WHERE id=?", [id], (err, user, fields) => {
        if(err){
            // Reject if query fails
            reject(err);
        }else {
            // Resolve with the found user
            resolve(user[0]);
        }
    })
});


/**
 * Add a new user with given username, status, and balance
 */
let addUser = (username, status, balance) => new Promise((resolve, reject) => {
    db.query("INSERT INTO casino_users (username, status, balance) VALUES (?, ?, ?)",
        [username, status, balance], (err, results) => {
            if(err){
                // Reject if insertion fails
                reject(err);
            }else{
                // Resolve with inserted user's ID
                resolve(results.insertId);
            }
        });
});


/**
 * Delete a user by ID
 */
let deleteUser = (id) => new Promise((resolve, reject) => {
    db.query("DELETE FROM casino_users WHERE id=?", [id], (err, results) => {
        if(err){
            // Reject on query error
            reject(err);
        }else{
            // Resolve with the result of deletion
            resolve(results);
        }
    })
});


/**
 * Update an existing user's information
 */
let updateUser = (username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id) => new Promise(async (resolve, reject) => {
    // Check if password is already hashed
    if(!isHashed(password)){
        // Hash the password if it's not already hashed
        password = await bcrypt.hashSync(password, 10);
    }

    db.query("UPDATE casino_users SET username = ?, email = ?, password = ?, date_of_birth = ?, firstname = ?, lastname = ?, country = ?, vip_level = ?, balance = ? WHERE id = ?",
        [username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id], (err, results) => {
            if(err){
                // Reject if update fails
                reject(err);
            }else{
                if(results.affectedRows > 0){
                    // Resolve only if at least one row was updated
                    resolve(results);
                }else{
                    // Reject if no rows were affected
                    reject(new Error("No rows were updated"));
                }
            }
        });
});


/**
 * Check if a password is already hashed
 */
function isHashed(password) {
    return typeof password === 'string' && password.startsWith('$2') && password.length === 60;
}


// Export all functions for use in controllers
module.exports = {
    getUsers,
    getAdmins,
    addUser,
    deleteUser,
    editUser,
    updateUser
}
