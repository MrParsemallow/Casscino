const userModel = require("../models/userModel");

//erklärbär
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

/**
 * Controller: Get a user Homepage (including JWT)
 */
async function getUserHome(req, res, next) {
    try {
        const user = await userModel.getUserHome(req.user.id);
        console.log(user.username)
        res.render('user/userHome', { user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}

function getAllUsers(req, res, next) {
    userModel.getAllUsers()
        .then(users => res.render('user/allUsers', {users}))
        //go to next function
        .catch(err => next(err))
}

/**
 * Controller: Get a user's profile (based on JWT)
 */
async function getUser(req, res, next) {
    try {
        const user = await userModel.getUser(req.user.id);
        //in case we have no authentication
        if (!req.user || !req.user.id) {
            return res.redirect('/login');
        }
        res.render('user/userProfile', { user });

    } catch (err) {
        res.status(500);
        next(err);
    }
}

/**
 * Controller: Show profile edit form (uses JWT ID)
 */
async function editUserForm(req, res, next) {
    try {
        const user = await userModel.getUser(req.user.id);
        if (!user) return res.status(404).send("User not found");
        res.render('user/editUser', {user});
    } catch (err) {
        res.status(500);
        next(err);
    }
}

/**
 * Controller: Save edited user profile (uses JWT ID)
 */
async function editUser(req, res, next) {
    const {username, firstname, lastname, email} = req.body;
    try {
        await userModel.editUser(req.user.id, username, firstname, lastname, email);
        res.redirect('/user/');
    } catch (err) {
        res.status(500);
        next(err);
    }
}

/**
 * Controller: Delete a user by ID (admin only).
 */
async function deleteUser(req, res, next) {
    try {
        await userModel.deleteUser(req.params.id);
        res.redirect('/logout');
    } catch (err) {
        res.status(500);
        next(err);
    }
}

async function getUserChat(req, res, next) {
    try {
        const user = await userModel.getUser(req.user.id);
        res.render('user/chat', { user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}

module.exports = {
    registerUser,
    getUserHome,
    getUser,
    getAllUsers,
    editUserForm,
    editUser,
    deleteUser,
    getUserChat
}