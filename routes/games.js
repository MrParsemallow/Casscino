const express = require ('express');
const router = express.Router();
const gamesController = require('../controllers/gamesController');
const authenticationService = require('../services/authentication.js')


router.use(authenticationService.authenticateJWTForUser);

router.get('/:name', gamesController.getGamer);


router.post('/save-result', gamesController.saveResult);

router.post('/update-balance', gamesController.updateBalance);

module.exports = router