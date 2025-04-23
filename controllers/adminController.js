// Import the admin model that interacts with the database
const adminModel = require("../models/adminModels");

/**
 * Controller to retrieve and display all users.
 */
function getUsers(req, res, next) {
    adminModel.getUsers()
        .then(users =>
            // Render the 'admin/users' view with the list of users
            res.render('admin/users', {users})
        )
        .catch(err => {
            // Send 500 error if something goes wrong

            res.redirect('/error?code=500&message=Internal+Server+Error')
        });
}

/**
 * Controller to retrieve and display a single user for editing.
 */
function editUser(req, res, next) {
    adminModel.editUser(req.params.id)
        .then(user =>
            // Render the 'admin/editUser' view with the user data
            res.render('admin/editUser', {user})
        )
        .catch(err =>
            // Send 500 error if something goes wrong
            res.redirect('/error?code=500&message=Internal+Server+Error')
        );
}

/**
 * Controller to add a new user.
 */
function addUser(req, res, next) {
    const {username, status, balance} = req.body;

    adminModel.addUser(username, status, balance)
        .then(() => {
            // Redirect back to the admin dashboard after successful addition
            res.redirect('/admin');
        })
        .catch(err => {
            // Log the error and send 500 error
            console.error("Error adding user", err);
            res.redirect('/error?code=500&message=Internal+Server+Error')
        });
}

/**
 * Controller to delete an existing user.
 */
function deleteUser(req, res, next) {
    const userid = req.params.id;

    adminModel.deleteUser(userid)
        .then(() => {
            // Redirect back to the admin dashboard after successful deletion
            res.redirect('/admin');
        })
        .catch(err => {
            // Log the error and respond with a JSON error message
            console.error("Error deleting user", err);
            res.status(500).json({error: "Internal error"});
        });
}

/**
 * Controller to update user information.
 */
function updateUser(req, res, next) {
    // Destructure data from the request body
    const {
        username,
        email,
        password,
        date_of_birth,
        firstname,
        lastname,
        country,
        vip_level,
        balance
    } = req.body;

    // Extract the user ID from the route parameter
    const {id} = req.params;

    // Log the operation for debugging
    console.log("Updating user with ID:", id);
    console.log("Request body:", req.body);

    adminModel.updateUser(
        username, email, password, date_of_birth,
        firstname, lastname, country, vip_level,
        balance, id
    )
        .then(() => {
            // Redirect back to the edit page for the user
            res.redirect('/admin/edit-user/' + req.params.id);
        })
        .catch(err => {
            // Log the error and send a 500 error
            console.error("Error updating user", err);
            res.redirect('/error?code=500&message=Internal+Server+Error')
        });
}

// Export the controller functions for use in routes
module.exports = {
    getUsers,
    addUser,
    deleteUser,
    editUser,
    updateUser
};
