const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController')
const authenticationService =require('../services/authentication');

router.use(authenticationService.authenticateJWTForUser)

router.get('/userHome', userController.getUserHome);

router.get('/userProfile', userController.getUser)

//  Edit own profile (GET + POST)
router.get('/editUser', userController.editUserForm);
router.post('/editUser', userController.editUser);


module.exports = router;