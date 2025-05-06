const express = require ('express');
const router = express.Router();
const gamesController = require('../controllers/gamesController');
const authenticationService = require('../services/authentication.js')

router.use(authenticationService.authenticateJWTForUser);

router.post('/save-result', gamesController.saveResult);

module.exports = router