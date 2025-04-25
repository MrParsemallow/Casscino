// Import the admin model that interacts with the database
const adminModel = require("../models/adminModels");

/**
 * Controller to retrieve and display all users.
 * This function calls the getUsers method from the admin model to fetch all users,
 * then renders the 'admin/users' view with the list.
 */
function getUsers(req, res, next) {
    adminModel.getUsers()
        .then(users =>
            // Render the 'admin/users' view with the list of users
            res.render('admin/users', {users})
        )
        .catch(err => {
            // If an error occurs, redirect to a custom error page with a 500 status
            res.redirect('/error?code=500&message=Internal+Server+Error')
        });
}

/**
 * Controller to retrieve and display a single user's data for editing.
 * This uses the user ID from the URL parameters and passes the user object to the view.
 */
function editUser(req, res, next) {
    adminModel.editUser(req.params.id)
        .then(user =>
            // Render the 'admin/editUser' view with the user data for editing
            res.render('admin/editUser', {user})
        )
        .catch(err =>
            // If an error occurs, redirect to a custom error page
            res.redirect('/error?code=500&message=Internal+Server+Error')
        );
}

/**
 * Controller to add a new user.
 * This receives user input from the request body and calls the model to add a user.
 */
function addUser(req, res, next) {
    // Destructure relevant fields from the request body
    const {username, status, balance} = req.body;

    adminModel.addUser(username, status, balance)
        .then(() => {
            // On successful addition, redirect to the admin dashboard
            res.redirect('/admin');
        })
        .catch(err => {
            // Log the error to console for debugging
            console.error("Error adding user", err);
            // Redirect to a generic error page
            res.redirect('/error?code=500&message=Internal+Server+Error')
        });
}

/**
 * Controller to delete an existing user.
 * This function receives the user ID via the route parameter and deletes the user.
 */
function deleteUser(req, res, next) {
    // Get the user ID from the request parameters
    const userid = req.params.id;

    adminModel.deleteUser(userid)
        .then(() => {
            // On successful deletion, redirect to the admin dashboard
            res.redirect('/admin');
        })
        .catch(err => {
            // Log the error and send a 500 status JSON response
            console.error("Error deleting user", err);
            res.status(500).json({error: "Internal error"});
        });
}

/**
 * Controller to update user information.
 * This function extracts updated user details from the request body and the user ID from route parameters.
 */
function updateUser(req, res, next) {
    // Destructure user fields from the request body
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

    // Extract the user ID from route parameters
    const {id} = req.params;

    // Log the operation for debugging purposes
    console.log("Updating user with ID:", id);
    console.log("Request body:", req.body);

    adminModel.updateUser(
        username, email, password, date_of_birth,
        firstname, lastname, country, vip_level,
        balance, id
    )
        .then(() => {
            // Redirect back to the edit page to show the updated data
            res.redirect('/admin/edit-user/' + req.params.id);
        })
        .catch(err => {
            // Log the error and redirect to an error page
            console.error("Error updating user", err);
            res.redirect('/error?code=500&message=Internal+Server+Error')
        });
}

// Export all controller functions so they can be used in the route definitions
module.exports = {
    getUsers,
    addUser,
    deleteUser,
    editUser,
    updateUser
};