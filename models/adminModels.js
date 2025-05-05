const bcrypt = require("bcrypt");
const db = require('../services/database').config;

let getAdmins = () => new Promise((resolve, reject) => {
        db.query("SELECT * FROM casino_admin", (err, users, fields) =>{
            if(err){
                reject(err);
            }
            else{
                resolve(users);
            }
        })
});

let getUsers = () => new Promise((resolve, reject) =>{
    db.query("SELECT * FROM casino_users", (err, users, fields) =>{
        if(err){
            reject(err);
        }else{
            resolve(users);
        }
    })
});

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



let updateUser = (username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id) => new Promise(async (resolve, reject) =>{
    // if(!isHashed(password)){
    //     password = await bcrypt.hashSync(password, 10);
    // }
    password = await bcrypt.hash(password, 10);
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

function isHashed(password) {
    return typeof password === 'string' && password.startsWith('$2') && password.length === 60;
}

module.exports = {
    getUsers,
    getAdmins,
    addUser,
    deleteUser,
    editUser,
    updateUser
}