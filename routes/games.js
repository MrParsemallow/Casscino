const express = require ('express');
const router = express.Router();
const gamesController = require('../controllers/adminController');
const authenticationService = require('../services/authentication.js')

module.exports = router