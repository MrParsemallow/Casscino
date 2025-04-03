const userModel = require('../models/userModels');




function getUser (req, res, next){
    userModel.getUser(req.params.id)
        .then(user => res.render('user/profile', {user}))
        .catch( err => res.sendStatus(500) );
}

function registerUser (req, res, next){
    const {username, email, password, date_of_birth} = req.body;

    userModel.registerUser(username, email, password, date_of_birth)
        .then(()=> {
            res.redirect('/login');
        })
        .catch( err => {
            console.error("Register failed", err);
            res.sendStatus(500)});
}


module.exports ={
    getUser,
    registerUser
};
