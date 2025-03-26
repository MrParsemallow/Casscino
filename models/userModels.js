const db = require('../services/database').config;

let getUsers = () => new Promise((resolve, reject) =>{
    db.query("SELECT * FROM users", (err, users, fields) =>{
        if(err){
            reject(err);
        }else{
            resolve(users);
        }
    })
});

function getUser(id){
    let user = users.find(user=> user.id === parseInt(id));
    if (typeof user !== 'undefined'){
        return user;
    }
    else {
        return 'Error 404; User not found'
    }
}

module.exports = {
    getUsers,
    getUser
}