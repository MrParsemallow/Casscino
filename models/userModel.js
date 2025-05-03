const db = require('../services/database.js').config

let getUsers = () => new Promise((resolve, reject) => {
    db.query("SELECT * FROM casino_users", function (err, users, fields) {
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
    db.query("SELECT * FROM casino_users WHERE id = ?", [id], function (err, user, fields) {
        if (err) {
            reject(err)
        } else {
            console.log(user);
            resolve(user[0])
        }
    })
})

let updateUser = (userData) => new Promise((resolve, reject) => {
    let sql = "UPDATE casino_users SET " +
        //db.escape prevents people to fuck with our sql by converting into plain string
        "name = " + db.escape(userData.name) +// this gives back 'Tony'
        ", surname = " + db.escape(userData.surname) +
        ", email = " + db.escape(userData.email) +
        ", country = " + db.escape(userData.country) +
        " WHERE id = " + parseInt(userData.id);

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
    updateUser
}