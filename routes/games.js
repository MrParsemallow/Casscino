const express = require ('express');
const router = express.Router();
const gamesController = require('../controllers/gamesController');
const authenticationService = require('../services/authentication.js')


router.use(authenticationService.authenticateJWTForUser);

router.get('/blackjack-classic', gamesController.getGamer);

router.get('/blackjack-retro', (req, res) => {
    res.render('games/blackjack-retro')
})

router.get('/blackjack-pixel', (req, res) =>{
    res.render ('games/blackjack-pixel')
})

router.post('/save-result', gamesController.saveResult);

router.post('/update-balance', gamesController.updateBalance);

module.exports = router