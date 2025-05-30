const userModel = require("../models/userModel");

//erklärbär

function getUserById(req, res, next) {
    //get me the user from the request, via the parameter id
    userModel.getUserById(req.params.id) //retrieve the user’s details from the database
        .then(user => res.render('userProfile', {user})) //If successful, it renders the user view, passing the retrieved user object.
        .catch(err => next(err)) // Else, 500 Internal Server Error
}

function editUser(req, res, next) {
    userModel.getUserById(req.params.id)
        .then(user => res.render('editUser', {user}))
        .catch(err => next(err))
}

function updateUser(req, res, next) {
    userModel.updateUser(req.body)
        .then(user => res.render('userProfile', {user}))
        .catch(err => next(err))
}

async function registerUser(req, res, next) {
    const { name, surname, username, email, password } = req.body;
    try {
        await userModel.registerUser(name, surname, username, email, password );
        res.redirect('/');
    } catch (err) {
        res.status(500);
        next(err);
    }
}

module.exports = {
    getUserById,
    editUser,
    updateUser,
    registerUser
}