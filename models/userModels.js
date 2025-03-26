const db = require('../services/database.js').config;

let getUsers = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM users", function (err, users, fields) {
        if (err) {
            reject(err);
        } else {
            resolve(users);
        }
    })
})

let getUser = (id) => new Promise((resolve, reject) => {
    db.query("SELECT * FROM users WHERE id = ?", [id] ,function (err, user, fields) {
        if (err) {
            reject(err);
        } else {
            resolve(user[0]);
        }
    })
})

module.exports = {
    getUsers,
    getUser
}