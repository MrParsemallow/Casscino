const userModel = require('../models/userModels');
const adminModel = require("../models/adminModels");


function getUser(req, res, next) {
    userModel.getUser(req.params.id) //retrieve the user’s details from the database
        .then(user => res.render('user/profile', {user})) //If successful, it renders the user view, passing the retrieved user object.
        .catch(err => res.sendStatus(500)); // Else, 500 Internal Server Error
}

function registerUser(req, res, next) {
    const {username, email, password, date_of_birth, country, firstname, lastname} = req.body; //Extracts username... from the request body (req.body).
    userModel.registerUser(username, email, password, date_of_birth, country, firstname, lastname)// Calls userM.re... to store the user in the database.
        .then(() => {
            res.redirect('/login');
        })
        .catch(err => {
            console.error("Register failed", err);
            res.redirect('/error?code=500&message=Internal+Server+Error');
        });
}

function editUserForm(req, res, next) {
    userModel.getUser(req.params.id)
        .then(user => {
            if (!user) {
                return res.status(404).send("User not found");
            }
            res.render('user/edit-profile', {user});
        })
        .catch(err => {
            console.error("Error fetching user for edit:", err);
            res.redirect('/error?code=500&message=Internal+Server+Error');
        });
}

function editUser(req, res, next) {
    const { username, firstname, lastname, email, date_of_birth, country } = req.body;
    userModel.editUser(req.params.id, username, firstname, lastname, email, date_of_birth, country)
        .then(() => res.redirect('/user/' + req.params.id))  // Redirect to updated profile
        .catch(err => {
            console.error("Error updating user:", err);
            res.redirect('/error?code=500&message=Internal+Server+Error');
        });
}

function deleteUser(req, res, next) {
    const userid = req.params.id;

    userModel.deleteUser(userid)
        .then(() => {
            // Redirect back to the home after deletion
            res.redirect('/');
        })
        .catch(err => {
            // Log the error and respond with a JSON error message
            console.error("Error deleting user", err);
            res.status(500).json({error: "Internal error"});
        });
}


async function uploadImage (req, res) {
    try {
        // Check if a file was uploaded by Multer with CloudinaryStorage
        if (!req.file) {
            console.log("No file uploaded.");
            return res.status(400).redirect('/user/' + req.params.id + '?error=No file selected');
        }

        // The file is already uploaded to Cloudinary by the storage engine.
        // The URL is typically in req.file.path or req.file.secure_url
        // Log req.file to be sure of the property name from @fluidjs/multer-cloudinary
        console.log("Uploaded file details:", req.file);

        const imageUrl = req.file.path; // Or req.file.secure_url depending on the storage engine's output
        const userId = req.params.id;



        if (!imageUrl) {
            console.error("Cloudinary URL not found in req.file");
            return res.status(500).send('Upload succeeded but failed to get URL.');
        }

        // Save the Cloudinary URL to the user's record in the database
        await userModel.saveProfilePicture(userId, imageUrl);

        console.log(`Profile picture updated for user ${userId}`);

        // Redirect back to the user's profile page
        res.redirect('/user/' + userId);


    } catch (err) {
        console.error("Error uploading profile picture or saving to DB:", err);
        // Redirect back with a generic error message, or render an error page
        res.status(500).redirect('/user/' + req.params.id + '?error=Upload failed');
        // Or: res.status(500).send('Server error during image upload.');
    }
}



module.exports = {
    getUser,
    registerUser,
    editUser,
    editUserForm,
    uploadImage,
    deleteUser
};
