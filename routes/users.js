const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController')
const authenticationService =require('../services/authentication');


router.use(authenticationService.authenticateJWTForUser)

router.get('/', userController.getUserHome);

router.get('/userProfile', userController.getUser)
router.get('/allUsers', userController.getAllUsers);

//  Edit own profile (GET + POST)
router.get('/editUser', userController.editUserForm);
router.post('/editUser', userController.editUser);
router.post('/delete-user/:id', userController.deleteUser);

router.get('/chat', userController.getUserChat)


module.exports = router;