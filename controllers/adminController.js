const adminModel = require("../models/adminModel");

function getUsers(req, res, next) {
    adminModel.getUsers()
        .then(users => res.render('admin/users', {users}))
        //go to next function
        .catch(err => next(err))
}

module.exports ={
    getUsers
}
