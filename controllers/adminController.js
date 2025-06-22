// Import the admin model to interact with the database
const adminModel = require("../models/adminModels");

/**
 * Controller: Display a list of all users for the admin panel.
 */
async function getUsers(req, res, next) {
    try {
        const users = await adminModel.getUsers();  // Fetch all users
        res.render('admin/users', { users });       // Render users in admin view
    } catch (err) {
        res.status(500);
        next(err);
    }
}

/**
 * Controller: Render edit form for a single user (by ID).
 */
async function editUser(req, res, next) {
    try {
        const user = await adminModel.editUser(req.params.id); // Get user by ID
        // if user is not found, send 404
        if (!user) return res.status(404).send("User not found");
        res.render('admin/editUser', { user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}

/**
 * Controller: Add a new user from admin panel.
 */
async function addUser(req, res, next) {
    //thats what we send in the form to the server

    const { username, status, balance } = req.body;

    try {
        await adminModel.addUser(username, status, balance);
        res.redirect('/admin/overview'); // Redirect to admin overview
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
        //req.params.id takes id from url :id
        await adminModel.deleteUser(req.params.id);
        res.redirect('/admin/overview');
    } catch (err) {
        res.status(500);
        next(err);
    }
}

/**
 * Controller: Update user info from admin form submission.
 */
async function updateUser(req, res, next) {
    const {username,email,password,date_of_birth,firstname,lastname,country,vip_level,balance} = req.body;
    //takes id from url :id
    const { id } = req.params;

    try {
        await adminModel.updateUser(username,email,password,date_of_birth,firstname,lastname,country,vip_level,balance,id);

        res.redirect(`/admin/edit-user/${id}`);
    } catch (err) {
        res.status(500);
        next(err);
    }
}

// Export admin controller methods
module.exports = {
    getUsers,
    addUser,
    deleteUser,
    editUser,
    updateUser
};
