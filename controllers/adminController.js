const adminModel = require("../models/adminModel");

function getUsers(req, res, next) {
    adminModel.getUsers()
        .then(users => res.render('admin/user', {users}))
        //go to next function
        .catch(err => next(err))
}

module.exports ={
    getUsers
}
