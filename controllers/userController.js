// Import the user model and admin model to interact with the database
const userModel = require('../models/userModels');


/**
 * Controller to get a single user's profile
 */
function getUser(req, res, next) {
    console.log(req.user);
    userModel.getUser(req.user.id) // ✅ Use JWT user id
        .then(user => {
            if (!user) {
                return res.redirect('/login'); // ❗ Optional: If no user found
            }
            res.render('user/profile', { user }); // ✅ Pass user to EJS
        })
        .catch(err => {
            console.error(err);
            res.sendStatus(500); // ❗ Handle server error
        });
}


/**
 * Controller to register a new user
 */
function registerUser(req, res, next) {
    const {username, email, password, date_of_birth, country, firstname, lastname} = req.body; // Extract user input from request body
    userModel.registerUser(username, email, password, date_of_birth, country, firstname, lastname) // Call model function to insert user into DB
        .then(() => {
            res.redirect('/login'); // On success, redirect to login page
        })
        .catch(err => {
            console.error("Register failed", err); // Log the error
            res.redirect('/error?code=500&message=Internal+Server+Error'); // Redirect to error page
        });
}


/**
 * Controller to render edit profile form
 */
function editUserForm(req, res, next) {
    userModel.getUser(req.params.id) // Fetch user details by ID
        .then(user => {
            if (!user) {
                return res.status(404).send("User not found"); // If not found, send 404
            }
            res.render('user/edit-profile', {user}); // If found, render edit form with user data
        })
        .catch(err => {
            console.error("Error fetching user for edit:", err); // Log error
            res.redirect('/error?code=500&message=Internal+Server+Error'); // Redirect to error page
        });
}


/**
 * Controller to handle profile updates
 */
function editUser(req, res, next) {
    const { username, firstname, lastname, email, date_of_birth, country } = req.body; // Extract updated user info
    userModel.editUser(req.params.id, username, firstname, lastname, email, date_of_birth, country) // Update DB
        .then(() => res.redirect('/user/' + req.params.id)) // Redirect to updated profile
        .catch(err => {
            console.error("Error updating user:", err); // Log error
            res.redirect('/error?code=500&message=Internal+Server+Error'); // Redirect to error page
        });
}


/**
 * Controller to delete a user
 */
function deleteUser(req, res, next) {
    const userid = req.params.id; // Get user ID from params

    userModel.deleteUser(userid) // Call model to delete user
        .then(() => {
            res.redirect('/'); // On success, redirect to homepage
        })
        .catch(err => {
            console.error("Error deleting user", err); // Log error
            res.status(500).json({error: "Internal error"}); // Respond with JSON error
        });
}


/**
 * Controller to handle profile image upload
 */
async function uploadImage (req, res) {
    try {
        // Check if file exists (uploaded by multer and cloudinary storage)
        if (!req.file) {
            console.log("No file uploaded.");
            return res.status(400).redirect('/user/' + req.params.id + '?error=No file selected');
        }

        console.log("Uploaded file details:", req.file); // Log file details

        const imageUrl = req.file.path; // Get the uploaded image URL from Cloudinary
        const userId = req.params.id; // Get user ID

        if (!imageUrl) {
            console.error("Cloudinary URL not found in req.file");
            return res.status(500).send('Upload succeeded but failed to get URL.');
        }

        await userModel.saveProfilePicture(userId, imageUrl); // Save image URL to DB

        console.log(`Profile picture updated for user ${userId}`); // Log success

        res.redirect('/user/' + userId); // Redirect to user profile

    } catch (err) {
        console.error("Error uploading profile picture or saving to DB:", err); // Log error
        res.status(500).redirect('/user/' + req.params.id + '?error=Upload failed'); // Redirect with error message
    }
}


// Export controller functions
module.exports = {
    getUser,
    registerUser,
    editUser,
    editUserForm,
    uploadImage,
    deleteUser
};
