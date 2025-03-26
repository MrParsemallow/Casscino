const userModel = require('../models/userModels');

function getUsers ( req, res, next){
    userModel.getUsers()
        .then( users => res.render('users', {users}) )
        .catch( err => res.sendStatus(500) );
}

function getUser (req, res, next){
    userModel.getUser(req.params.id)
        .then(user => res.render('user', {user}))
        .catch( err => res.sendStatus(500) );
}

function addUser (req, res, next){
    const { username, status, balance} = req.body;

    userModel.addUser(username, status, balance)
        .then(()=> {
            res.redirect('/users');
        })
        .catch( err => {
            console.error("Error adding user", err);
            res.sendStatus(500)});
}

function deleteUser (req, res, next){
    const userid = req.params.id;

    userModel.deleteUser(userid)
        .then(() => {
            res.redirect('/users');
        })
        .catch(err => {
            console.error("Error deleting user", err);
            res.status(500).json({error: "Internal error"});
        })
}

module.exports ={
    getUsers,
    getUser,
    addUser,
    deleteUser
};
