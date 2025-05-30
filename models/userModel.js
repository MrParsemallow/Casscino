const db = require('../services/database.js')
const bcrypt = require('bcrypt')


async function registerUser(name, surname, username, email, password) {
    // Hash the password securely
    const hash = await bcrypt.hash(password, 10);

    // Insert new user into the database
    const [results] = await db.execute(
        "INSERT INTO codeReview_users (name, surname, username, email, password) VALUES (?, ?, ?, ?, ?)",
        [name, surname, username, email, hash]
    );

    return results.insertId; // Return new user's ID
}


let getUserById = (id) => new Promise((resolve, reject) => {
    //WHERE filters the results to only include rows where the id column matches a specific value;
    // the ? is a placeholder. the [i] array is the actual value that will replace the placeholder.
    db.query("SELECT * FROM users WHERE id = ?", [id], function (err, user, fields) {
        if (err) {
            reject(err)
        } else {
            console.log(user);
            resolve(user[0])
        }
    })
})

let updateUser = (id, name, surname, email, info, password) => new Promise((resolve, reject) => {
    db.query("UPDATE users SET name=?, surname=?, hero=?, email=?, info=?, password=? WHERE id=?",
        [name, surname, email, info, password, id],
        (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
});


module.exports = {
    getUserById,
    updateUser,
    registerUser
}