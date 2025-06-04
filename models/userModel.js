const db = require('../services/database.js')
const bcrypt = require('bcrypt')

//getUser by ID
async function getUser(id) {
    //WHERE filters the results to only include rows where the id column matches a specific value;
    // the ? is a placeholder. the [i] array is the actual value that will replace the placeholder.
    const [rows] = await db.execute("SELECT * FROM codeReview_users WHERE id = ?", [id]);
    return rows[0] || null; // Return user or null if not found
}

async function getAllUsers() {
    //we put users into an array, because otherwise we also get the reference rows, an empty table structure, we have to do this because of db.execute
    //db.execute prevents SQL injections, is safer than query,also less resources are used
    const [users] = await db.execute("SELECT * FROM codeReview_users");
    return users;
}

/**
* Register a new User
*/
async function registerUser(name, surname, username, email, password) {
    // Hash the password securely
    const hash = await bcrypt.hash(password, 10);//saltrounds

    // Insert new user into the database
    // const [results] =
    await db.execute(
        "INSERT INTO codeReview_users (name, surname, username, email, password) VALUES (?, ?, ?, ?, ?)",
        [name, surname, username, email, hash]
    );

    // console.log(results.insertId)
    // return results.insertId; // Return new user's ID
}

/**
 * Edit user details by ID.
 * @param {number} id - User ID
 * @param {...string} fields - User profile fields to update
 * @returns {Object} - SQL update result
 */
async function editUser(id, username, name, surname, email) {
    const [results] = await db.execute(
        "UPDATE codeReview_users SET username=?, name=?, surname=?, email=? WHERE id=?",
        [username, name, surname, email, id]
    );
    return results; // Return DB update result
}

/**
 * Delete a user from the database.
 * @param {number} id - The user's ID
 * @returns {Promise<Object>} - Result of the deletion
 */
async function deleteUser(id) {
    const [results] = await db.execute("DELETE FROM codeReview_users WHERE id=?", [id]);
    console.log(results)
    return results;
}



module.exports = {
    getUser,
    getAllUsers,
    editUser,
    registerUser,
    deleteUser,
}