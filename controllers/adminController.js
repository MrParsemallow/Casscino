const adminModel = require("../models/adminModels");

function getUsers ( req, res, next){
    adminModel.getUsers()
        .then( users => res.render('admin/users', {users}) )
        .catch( err => res.sendStatus(500) );
}

function editUser (req, res, next){
    adminModel.editUser(req.params.id)
        .then(user => res.render('admin/editUser', {user}))
        .catch( err => res.sendStatus(500) );
}

function addUser (req, res, next){
    const { username, status, balance} = req.body;

    adminModel.addUser(username, status, balance)
        .then(()=> {
            res.redirect('/admin');
        })
        .catch( err => {
            console.error("Error adding user", err);
            res.sendStatus(500)});
}

function deleteUser (req, res, next){
    const userid = req.params.id;

    adminModel.deleteUser(userid)
        .then(() => {
            res.redirect('/admin');
        })
        .catch(err => {
            console.error("Error deleting user", err);
            res.status(500).json({error: "Internal error"});
        })
}




function updateUser (req, res, next){
    const { username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance} = req.body;
    const {id} = req.params;

    console.log("Updating user with ID:", id);  // Log ID and other fields
    console.log("Request body:", req.body);

    adminModel.updateUser(username, email, password, date_of_birth, firstname, lastname, country, vip_level, balance, id)
        .then(()=> {
            res.redirect('/admin/edit-user/'+ req.params.id);
        })
        .catch( err => {
            console.error("Error updating user", err);
            res.status(500)});
}

module.exports ={
    getUsers,
    addUser,
    deleteUser,
    editUser,
    updateUser
};