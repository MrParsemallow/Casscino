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

let editUser = (id) => new Promise((resolve, reject) =>{
    db.query("SELECT * FROM casino_users WHERE id=?",[id], (err, user, fields) =>{
        if(err){
            reject(err);
        }else {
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

let updateUser = (username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id) => new Promise((resolve, reject) =>{
    db.query("UPDATE casino_users SET username = ?, email = ?, password = ?, date_of_birth = ?, firstname = ?, lastname = ?, country = ?, vip_level = ?, balance = ? WHERE id = ?",
        [username, email, password, date_of_birth, firstname, lastname, country,vip_level, balance, id], (err, results) =>{
        if(err){
            reject(err);
        }else{
            if(results.affectedRows > 0){
                resolve(results);
            }else{
                reject(new Error("No rows were updated"));
            }

        }
        });
});

module.exports = {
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
    editUser,
    updateUser,
    registerUser,
    updateUser
}