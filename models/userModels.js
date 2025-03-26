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
    db.query("SELECT * FROM casino_users WHERE user_id=?",[id], (err, user, fields) =>{

        if(err){
            reject(err);
        }else{
            resolve(user[0]);
        }

    })
})

/*function getUser(id){
    let user = users.find(user=> user.id === parseInt(id));
    if (typeof user !== 'undefined'){
        return user;
    }
    else {
        return 'Error 404; User not found'
    }
}
*/
module.exports = {
    getUsers,
    getUser
}