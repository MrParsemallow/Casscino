const userModel = require("../models/userModel");
//menu controller takes the request, response and next object
//erklärbär
function getUsers(req, res, next) {
    userModel.getUsers()
        .then(users => res.render('users', {users}))
        .catch(err => res.sendStatus(500))
}

function getUserById(req, res, next) {
    //get me the user from the request, via the parameter id
    userModel.getUserById(req.params.id) //retrieve the user’s details from the database
        .then(user => res.render('userProfile', {user})) //If successful, it renders the user view, passing the retrieved user object.
        .catch(err => res.sendStatus(500)); // Else, 500 Internal Server Error
}


function editUser(req, res, next) {
    userModel.getUserById(req.params.id)
        .then(user => res.render('editUser', {user}))
        .catch(error => res.sendStatus(500))
}

function updateUser(req, res, next) {
    userModel.updateUser(req.body)
        .then(user => res.render('userProfile', {user}))
        .catch(error => res.sendStatus(500))
}

module.exports = {
    getUsers,
    getUserById,
    editUser,
    updateUser
}