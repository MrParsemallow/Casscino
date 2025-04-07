const express = require ('express');
const router = express.Router();
const userController = require('../controllers/userController');

const authenticationService = require('../services/authentication.js')

// prevent unauthorized access to user routes
router.use(authenticationService.authenticateJWT)


router.get('/:id', userController.getUser);
router.get('/edit-user/:id',userController.editUser);
router.get('/edit-profile/:id', userController.editUserForm);

router.post('/edit-profile/:id', userController.editUser);
router.post('/:id/picture', userController.uploadProfilePicture);


module.exports = router;