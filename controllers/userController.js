const userModel = require("../models/userModel");
//menu controller takes the request, response and next object
function getUsers(req, res, next) {
    const users = userModel.getUsers();
    res.render('users', {users});
}

function getUser(req, res, next) {
    //req params bitte erklären luki
    const user = userModel.getUser(parseInt(req.params.id));
    res.render('userProfile', {user})
}

module.exports = {
    getUsers,
    getUser
}