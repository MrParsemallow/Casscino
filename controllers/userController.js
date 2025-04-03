const userModel = require('../models/userModels');

function getUsers(req, res, next) {
    userModel.getUsers()
        .then(users => res.render('admin/users', {users}))
        .catch(err => res.sendStatus(500));
}

function getUser (req, res, next){
    userModel.getUser(req.params.id)
        .then(user => res.render('user/profile', {user}))
        .catch( err => res.sendStatus(500) );
}

function editUser (req, res, next){
    userModel.getUser(req.params.id)
        .then(user => res.render('admin/editUser', {user}))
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


function registerUser (req, res, next){
    const {username, email, password, date_of_birth} = req.body;

    userModel.registerUser(username, email, password, date_of_birth)
        .then(() => {
            res.redirect('/login');
        })
        .catch(err => {
            console.error("Register failed", err);
            res.sendStatus(500)
        });
}

function editUserForm(req, res, next) {
    userModel.getUser(req.params.id)
        .then(user => {
            if (!user) {
                return res.status(404).send("User not found");
            }
            res.render('edit-profile', { user });
        })
        .catch(err => {
            console.error("Error fetching user for edit:", err);
            res.sendStatus(500);
        });
}

function editUser(req, res, next) {
    const { username, email, date_of_birth, country } = req.body;

    userModel.updateUser(req.params.id, username, email, date_of_birth, country)
        .then(() => res.redirect('/user/' + req.params.id))  // Redirect to updated profile
        .catch(err => {
            console.error("Error updating user:", err);
            res.sendStatus(500);
        });
}

function updateUser (req, res, next){
    const { username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance} = req.body;
    const {id} = req.params;

    console.log("Updating user with ID:", id);  // Log ID and other fields
    console.log("Request body:", req.body);

    userModel.updateUser(username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id)
    .then(()=> {
        res.redirect('/users/edit-user/'+ req.params.id);
    })
    .catch( err => {
        console.error("Error updating user", err);
        res.status(500)});
}

module.exports ={
    getUsers,
    getUser,
    addUser,
    deleteUser,
    registerUser,
    editUser,
    updateUser,
    registerUser,
    editUserForm,
    editUser
};
