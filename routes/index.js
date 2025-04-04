const express = require ('express');
const userController = require('../controllers/userController');
const adminController = require('../controllers/adminController');
const router = express.Router();
const authenticationService = require('../services/authentication');
const userModel = require('../models/userModels');
const adminModels = require('../models/adminModels.js')

router.get('/', (req, res) => {
   res.render ('index', { title:'Express'});
})

// router.get('/login', (req, res) => {
//     res.render ('shared/login');
// })

router.route('/login')
    .get((req,res,next) => {
        res.render('shared/login')
    })
    .post((req,res, next) => {
        adminModels.getUsers()
            .then((users) => {
                // req.body => comes from the login.ejs that form posts username & password
                // users => comes from the userModel
                // res => is needed for sending the response from the authenticationService
                authenticationService.authenticateUser(req.body, users, res)
            })
            .catch((err) => {
                res.sendStatus(500)
            })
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

router.get('/logout', (req, res) =>{
    res.cookie('accessToken', '', {maxAge: 0});
    res.redirect('/')
})

module.exports = router;