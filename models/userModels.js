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

let editUser = (id, username, firstname, lastname, email, date_of_birth, country) => new Promise((resolve, reject) => {
    db.query("UPDATE casino_users SET username=?, firstname=?, lastname=?, email=?, date_of_birth=?, country=? WHERE id=?",
        [username, firstname, lastname, email, date_of_birth, country, id],
        (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
});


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

let saveProfilePicture = (id, imageUrl) => new Promise((resolve, reject) => {
    db.query("UPDATE casino_users SET profile_picture=? WHERE id=?", [imageUrl, id], (err, results) => {
        if (err) reject(err);
        else resolve(results);
    });
});




module.exports = {
    getUser,
    editUser,
    registerUser,
    saveProfilePicture
}