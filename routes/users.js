const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const upload = require('../services/multer');
const authenticationService = require('../services/authentication.js');

//  Protect authenticated user API data (used for frontend user checks)
router.get('/api/data', authenticationService.authenticateJWTForUser, (req, res) => {
    res.json({
        message: 'Welcome, User!',
        user: req.user
    });
});

//  Authenticated user's profile (replaces insecure '/:id')
router.get('/profile',authenticationService.authenticateJWTForUser, userController.getUser);

//  Edit own profile (GET + POST)
router.get('/edit-profile', userController.editUserForm);
router.post('/edit-profile', authenticationService.authenticateJWTForUser, userController.editUser);

//  Upload profile picture
router.post('/upload', authenticationService.authenticateJWTForUser, upload.single("image"), userController.uploadImage);

//  Delete own account
router.post('/delete', authenticationService.authenticateJWTForUser, userController.deleteUser);

//  Get and update balance (authenticated only)
router.get('/balance', userController.getBalance);
router.post('/balance', authenticationService.authenticateJWTForUser, userController.updateBalance);

//  Optional: game overview per user (still needs auth if sensitive)
router.get('/overview/:id', (req, res) => {
    res.render('user/gameOverview', { userId: req.params.id });
});

router.get('/games/blackjack-classic', (req, res) => {
    res.render('games/blackjack-classic')
})

router.get('/games/blackjack-retro', (req, res) => {
    res.render('games/blackjack-retro')
})

router.get('/games/blackjack-pixel', (req, res) =>{
    res.render ('games/blackjack-pixel')
})

module.exports = router;
