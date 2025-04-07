const userModel = require('../models/userModels');



function getUser (req, res, next){
    userModel.getUser(req.params.id) //retrieve the user’s details from the database
        .then(user => res.render('user/profile', {user})) //If successful, it renders the user view, passing the retrieved user object.
        .catch( err => res.sendStatus(500) ); // Else, 500 Internal Server Error
}

function registerUser (req, res, next){
    const {username, email, password, date_of_birth, country} = req.body; //Extracts username... from the request body (req.body).
    userModel.registerUser(username, email, password, date_of_birth, country)// Calls userM.re... to store the user in the database.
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
            res.render('user/edit-profile', { user });
        })
        .catch(err => {
            console.error("Error fetching user for edit:", err);
            res.sendStatus(500);
        });
}

function editUser(req, res, next) {
    const { username, email, date_of_birth, country } = req.body;
    userModel.editUser(req.params.id, username, email, date_of_birth, country)
        .then(() => res.redirect('/user/' + req.params.id))  // Redirect to updated profile
        .catch(err => {
            console.error("Error updating user:", err);
            res.sendStatus(500);
        });
}

const path = require('path');
async function uploadProfilePicture(req, res) {
    try {
        if (!req.files || !req.files.picture) {
            return res.status(400).send({
                status: false,
                message: 'No file uploaded'
            });
        }

        let picture = req.files.picture;
        let filePath = path.join(__dirname, '../uploads', `${req.params.id}.jpg`);

        picture.mv(filePath, function (err) {
            if (err) {
                return res.status(500).send({
                    status: false,
                    message: 'File upload failed',
                    error: err
                });
            }

            res.redirect(`/user/${req.params.id}`); // Redirect back to the profile
        });
    } catch (err) {
        res.status(500).send(err);
    }
}


module.exports ={
    getUser,
    registerUser,
    editUser,
    editUserForm,
    uploadProfilePicture
};
