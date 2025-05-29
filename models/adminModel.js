const db = require('../services/database.js').config
const bcrypt = require('bcrypt')

let getUsers = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM codeReview_users", function (err, users, fields) {
        if (err) {
            reject(err)
        } else {
            console.log(users);
            resolve(users)
        }
    })
})

module.exports = {
    getUsers
}