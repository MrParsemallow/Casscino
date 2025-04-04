const express = require ('express');
const userController = require('../controllers/userController');
const adminController = require('../controllers/adminController');
const router = express.Router();
const authenticationService = require('../services/authentication');
const userModel = require('../models/userModels');

router.get('/', (req, res) => {
   res.render ('index', { title:'Express'});
})

router.get('/login', (req, res) => {
    res.render ('shared/login');
})

router.get('/register', (req, res) => {
    res.render ('shared/register');
})
router.post('/register', userController.registerUser);


router.get('/cookies', (req, res) => {
   let counter = req.cookies['visitCounter'];
   console.log('Current counter is ' + counter);
   if (isNaN(counter)) counter = 0;
   counter++;
    console.log('New counter is:' + counter);
   res.cookie('visitCounter', counter, { maxAge: 2*60*60*1000});
    res.send('Counter is now at ' + counter);
})

module.exports = router;