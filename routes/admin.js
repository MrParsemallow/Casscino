const express = require ('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authenticationService = require('../services/authentication.js')

// prevent users from accessing admin routes
router.use(authenticationService.authenticateJWTForAdmin)


router.get('/', adminController.getUsers);

router.post('/add-user', adminController.addUser);
router.post('/delete-user/:id', adminController.deleteUser);
router.post('/edit-user/:id', adminController.updateUser);

router.get('/edit-user/:id',adminController.editUser);

module.exports = router;