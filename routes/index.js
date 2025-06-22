const express = require ('express');
const userController = require('../controllers/userController');
const router = express.Router();
const authenticationService = require('../services/authentication');
const userModel = require('../models/userModels');
const adminModels = require('../models/adminModels.js')


router.get('/', (req, res) => {
    res.render ('index', { title:'Express'});
})

router.get('/error', (req, res) => {
    res.render('shared/errorpage')
})
router.get('/forbidden', (req, res) => {
    res.render('shared/forbidden')
})

router.route('/login')
    .get((req, res, next) => {
        // If error query param is present(URL), show error message
        res.render('shared/login', { error: req.query.error === 'true' });
    })
    .post(async (req, res, next) => {
        try {
            // Get all admins from database
            const adminUsers = await adminModels.getAdmins();

            // Try authenticating as admin
            return await authenticationService.authenticateAdmin(req.body, adminUsers, res);

        } catch (adminErr) {
            // If not in admin table, try normal users
            try {
                const users = await adminModels.getUsers();

                // Authenticate as normal user
                return await authenticationService.authenticateUser(req.body, users, res);

            } catch (userErr) {
                // Something went wrong with user lookup or auth
                res.status(500)
                next(userErr);
            }
        }
    });


router.get('/register', (req, res) => {
    res.render ('shared/register');
})
router.post('/register', userController.registerUser);


//router.get('/cookies', (req, res) => {
//    let counter = req.cookies['visitCounter'];
//    console.log('Current counter is ' + counter);
//  if (isNaN(counter)) counter = 0;
//    counter++;
//    console.log('New counter is:' + counter);
//    res.cookie('visitCounter', counter, { maxAge: 2*60*60*1000});
//    res.send('Counter is now at ' + counter);
//})

router.get('/logout', (req, res) => {
    //clear cookie and redirect to login page
    res.clearCookie('jwt', { path: '/' });
    res.redirect('/login');
});

module.exports = router;