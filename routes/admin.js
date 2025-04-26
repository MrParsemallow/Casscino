const express = require ('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authenticationService = require('../services/authentication.js')

router.get('/overview', adminController.getUsers);
// prevent users from accessing admin routes


router.get('/api/data', authenticationService.authenticateJWTForAdmin,(req, res) => {
    res.json({
        message: 'Welcome, admin!',
        user: req.user
    });
});



router.post('/add-user', adminController.addUser);
router.post('/delete-user/:id', adminController.deleteUser);
router.post('/edit-user/:id', adminController.updateUser);

router.get('/edit-user/:id',adminController.editUser);

module.exports = router;