const db = require('../services/database.js').config;

let getUsers = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM casino_users", function (err, users, fields) {
        if (err) {
            reject(err);
        } else {
            resolve(users);
        }
    })
})

let getUser = (id) => new Promise((resolve, reject) => {
    db.query("SELECT * FROM casino_users WHERE id = ?", [id] ,function (err, casino_users, fields) {
        if (err) {
            reject(err);
        } else {
            resolve(casino_users[0]);
        }
    })
})

module.exports = {
    getUsers,
    getUser
}