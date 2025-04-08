const userModel = require('../models/userModels');
const multer = require('multer');
const storage = require('../services/cloudinaryStorage');
const upload = multer({ storage });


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
            res.sendStatus(500)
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
            res.sendStatus(500);
        });
}

function editUser(req, res, next) {
    const { username, firstname, lastname, email, date_of_birth, country } = req.body;
    userModel.editUser(req.params.id, username, firstname, lastname, email, date_of_birth, country)
        .then(() => res.redirect('/user/' + req.params.id))  // Redirect to updated profile
        .catch(err => {
            console.error("Error updating user:", err);
            res.sendStatus(500);
        });
}


async function uploadProfilePicture(req, res, next) {
    try {
        const imageUrl = req.file.path;
        const publicId = req.file.filename;
        const userId = req.params.id;

        await userModel.saveProfilePicture(userId, imageUrl, publicId);
        res.redirect(`/user/${userId}`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Upload failed');
    }
}



module.exports = {
    getUser,
    registerUser,
    editUser,
    editUserForm,
    uploadProfilePicture,
    upload
};
