const userModel = require('../models/userModels');

function getUsers ( req, res, next){
    userModel.getUsers()
        .then( users => res.render('users', {users}) )
        .catch( err => res.sendStatus(500) );
}

function getUser (req, res, next){
    let user = userModel.getUser(req.params.id);
    res.render('user',{ user});
}

module.exports ={
    getUsers,
    getUser
};
