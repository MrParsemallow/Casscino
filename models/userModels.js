const db = require('../services/database').config;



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


module.exports = {
    getUser,
    editUser,
    registerUser
}