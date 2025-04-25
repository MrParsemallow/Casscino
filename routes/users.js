const express = require ('express');
const router = express.Router();
// const { upload, ...userController } = require('../controllers/userController');
// const userModel = require("../models/userModels");
const userController = require('../controllers/userController');
const upload = require('../services/multer');

// require authenticationService from the authentication file
const authenticationService = require('../services/authentication.js')
const adminController = require("../controllers/adminController");

// prevent unauthorized access to user routes
// will be checked everytime the user wants to access any of the routes that are "defined" afterwards

router.use(authenticationService.authenticateJWT)

router.get('/overview/:id', (req, res) =>{
    res.render('user/gameOverview', {userId: req.params.id})
})
router.get('/:id', userController.getUser);
router.get('/edit-user/:id',userController.editUser);
router.get('/edit-profile/:id', userController.editUserForm);
router.post('/delete-user/:id', userController.deleteUser);

router.post('/edit-profile/:id', userController.editUser);


router.post("/:id/upload", upload.single("image"), userController.uploadImage);



module.exports = router;