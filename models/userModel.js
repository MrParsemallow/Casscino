const db = require('../services/database.js').config
const bcrypt = require('bcrypt')

let getUsers = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM users", function (err, users, fields) {
        if (err) {
            reject(err)
        } else {
            console.log(users);
            resolve(users)
        }
    })
})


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



let addUser = (userData) => new Promise( async (resolve, reject) => {
    userData.password = await bcrypt.hash(userData.password, 10);
    let sql = `INSERT INTO ${users} (name, surname, hero, email, info, password)
VALUES (` +
        db.escape(userData.name) + ", " +
        db.escape(userData.surname) + ", " +
        db.escape(userData.hero) + ", " +
        db.escape(userData.email) + ", " +
        db.escape(userData.info) + ", " +
        db.escape(userData.password) + ")";

    console.log(sql);

    db.query(sql, function (err, result, fields) {
        if (err) {
            reject(err)
        }
        // console.log(result.affectedRows + " rows have been affected")
        resolve(userData)
    })
})

module.exports = {
    getUsers,
    getUserById,
    updateUser,
    addUser
}