const userModel = require('../models/userModels');




function getUser (req, res, next){
    userModel.getUser(req.params.id)
        .then(user => res.render('user/profile', {user}))
        .catch( err => res.sendStatus(500) );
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
            res.render('user/edit-profile', { user });
        })
        .catch(err => {
            console.error("Error fetching user for edit:", err);
            res.sendStatus(500);
        });
}

function editUser(req, res, next) {
    const { username, email, date_of_birth, country } = req.body;

    userModel.editUser(req.params.id, username, email, date_of_birth, country)
        .then(() => res.redirect('/user/' + req.params.id))  // Redirect to updated profile
        .catch(err => {
            console.error("Error updating user:", err);
            res.sendStatus(500);
        });
}


module.exports ={
    getUser,
    registerUser,
    registerUser,
    editUser,
    registerUser,
    editUserForm,
    editUser
};
