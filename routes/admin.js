const express = require ('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authenticationService = require('../services/authentication.js')

// prevent users from accessing admin routes
router.use(authenticationService.authenticateJWT)

router.get('/api/data', (req, res) => {
    res.json({
        message: 'Welcome, admin!',
        user: req.user
    });
});

router.get('/overview', adminController.getUsers);

router.post('/add-user', adminController.addUser);
router.post('/delete-user/:id', adminController.deleteUser);
router.post('/edit-user/:id', adminController.updateUser);

router.get('/edit-user/:id',adminController.editUser);

module.exports = router;