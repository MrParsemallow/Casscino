const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const upload = require('../services/multer');
const authenticationService = require('../services/authentication.js');


router.use(authenticationService.authenticateJWTForUser)

//  Authenticated user's profile (replaces insecure '/:id')
router.get('/profile', userController.getUser);

//  Edit own profile (GET + POST)
router.get('/edit-profile', userController.editUserForm);
router.post('/edit-profile', userController.editUser);

//  Upload profile picture
router.post('/upload', upload.single("image"), userController.uploadImage);

//  Delete own account
router.post('/delete', userController.deleteUser);

//  Get and update balance (authenticated only)
router.get('/balance', userController.getBalance);
router.post('/balance', userController.updateBalance);

//  Optional: game overview per user (still needs auth if sensitive)
router.get('/overview', userController.getUserOverview);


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
