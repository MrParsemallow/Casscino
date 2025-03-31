const db = require('../services/database').config;

let getUsers = () => new Promise((resolve, reject) =>{
    db.query("SELECT * FROM casino_users", (err, users, fields) =>{
        if(err){
            reject(err);
        }else{
            resolve(users);
        }
    })
});

let getUser = (id) => new Promise((resolve, reject) =>{
    db.query("SELECT * FROM casino_users WHERE id=?",[id], (err, user, fields) =>{

        if(err){
            reject(err);
        }else{
            resolve(user[0]);
        }

    })
})

let addUser = (username, status, balance) => new Promise((resolve, reject) =>{
    db.query("INSERT INTO casino_users (username, status, balance) VALUES (?, ?, ?)",
        [username, status, balance], (err, results) =>{
        if(err){
            reject(err);
        }else{
            resolve(results.insertId);
        }
        });
});

let deleteUser = (id) => new Promise((resolve, reject) =>{
    db.query("DELETE FROM casino_users WHERE id=?",[id], (err, results) =>{
        if(err){
            reject(err);
        }else{
            resolve(results);
        }
    })
})

let registerUser = (username, email, password, date_of_birth) => new Promise((resolve, reject) =>{
    db.query("INSERT INTO casino_users (username, email, password, date_of_birth) VALUES (?, ?, ?, ?)",
        [username, email, password, date_of_birth], (err, results) =>{
        if(err){
            reject(err);
        }else{
            resolve(results.insertId);
        }
        });

});

let updateUser = (id, username, email, date_of_birth, country) => new Promise((resolve, reject) => {
    db.query("UPDATE casino_users SET username=?, email=?, date_of_birth=?, country=? WHERE id=?",
        [username, email, date_of_birth, country, id],
        (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
});


module.exports = {
    getUsers,
    getUser,
    addUser,
    deleteUser,
    registerUser,
    updateUser
}