// Import bcrypt for hashing passwords
const bcrypt = require("bcrypt");

// Import database configuration
const db = require('../services/database').config;


/**
 * Get a user by ID
 */
let getUser = (id) => new Promise((resolve, reject) =>{
    db.query("SELECT * FROM casino_users WHERE id=?",[id], (err, user, fields) =>{
        if(err){
            // Reject the promise if there's an error
            reject(err);
        }else{
            // Resolve with the first user object
            resolve(user[0]);
        }
    })
})


/**
 * Edit user details by ID
 */
let editUser = (id, username, firstname, lastname, email, date_of_birth, country) => new Promise((resolve, reject) => {
    db.query("UPDATE casino_users SET username=?, firstname=?, lastname=?, email=?, date_of_birth=?, country=? WHERE id=?",
        [username, firstname, lastname, email, date_of_birth, country, id],
        (err, results) => {
            if (err) {
                // Reject if query fails
                reject(err);
            } else {
                // Resolve with update results
                resolve(results);
            }
        });
});


/**
 * Register a new user with hashed password
 */
let registerUser = (username, email, password, date_of_birth, country, firstname, lastname) => new Promise(async (resolve, reject) =>{
    // Hash the password before saving
    const hash =  await bcrypt.hashSync(password, 10);

    db.query("INSERT INTO casino_users (username, email, password, date_of_birth, country, firstname, lastname) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [username, email, hash, date_of_birth, country, firstname, lastname], (err, results) =>{
            if(err){
                // Reject if insertion fails
                reject(err);
            }else{
                // Resolve with inserted user ID
                resolve(results.insertId);
            }
        });

});


/**
 * Delete a user by ID
 */
let deleteUser = (id) => new Promise((resolve, reject) =>{
    db.query("DELETE FROM casino_users WHERE id=?",[id], (err, results) =>{
        if(err){
            // Reject if deletion fails
            reject(err);
        }else{
            // Resolve with deletion results
            resolve(results);
        }
    })
})


/**
 * Save or update a user's profile picture
 */
let saveProfilePicture = (id, imageUrl) => new Promise((resolve, reject) => {
    db.query("UPDATE casino_users SET profile_picture=? WHERE id=?", [imageUrl, id], (err, results) => {
        if (err)
            // Reject if update fails
            reject(err);
        else
            // Resolve with update results
            resolve(results);
    });
});


// Export all defined functions
module.exports = {
    getUser,
    editUser,
    registerUser,
    deleteUser,
    saveProfilePicture
}
