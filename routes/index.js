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

router.get('/chat', (req, res) => {
    res.render('user/chat')
})

router.get('/games', (req, res) =>{
    res.render ('games/overview')
})


router.get('/blackjack', (req, res) => {
    res.render('games/overview-blackjack')
})

router.get('/games/blackjack-classic', (req, res) => {
    res.render('games/blackjack-classic')
})

router.get('/games/blackjack-retro', (req, res) => {
    res.render('games/blackjack-retro')
})

router.get('/games/blackjack-pixel', (req, res) =>{
    res.render ('games/blackjack-pixel')
})

router.get('/roulette', (req, res) =>{
    res.render ('games/overview-roulette')
})

router.get('/slots', (req, res) =>{
    res.render ('games/overview-slots')
})


router.get('/error', (req, res) => {
    res.render('shared/errorpage')
})
router.get('/forbidden', (req, res) => {
    res.render('shared/forbidden')
})
// add login route
router.route('/login')
    .get((req, res, next) => {
        res.render('shared/login', { error: req.query.error === 'true' });
    })
    .post(async (req, res, next) => {
        try {
            const adminUsers = await adminModels.getAdmins();

            // Try authenticating as admin
            return await authenticationService.authenticateAdmin(req.body, adminUsers, res);

        } catch (adminErr) {
            // If not in admin table, try normal users
            try {
                const users = await adminModels.getUsers();

                // Authenticate as normal user
                // req.body => comes from the login.ejs that form posts username & password
                // users => comes from the userModel
                // res => is needed for sending the response from the authenticationService
                return await authenticationService.authenticateUser(req.body, users, res);

            } catch (userErr) {
                // Something went wrong with user lookup or auth
                return res.sendStatus(500);
            }
        }
    });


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

// logout route
router.get('/logout', (req, res) =>{
    // remove accessToken and set maxAge to 0, redirect to landing page
    res.cookie('accessToken', '', {maxAge: 0});
    res.redirect('/')
})

module.exports = router;