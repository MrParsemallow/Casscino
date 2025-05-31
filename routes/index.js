const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const adminModels = require('../models/adminModel')
const authenticationService = require('../services/authentication')

router.get("/", (req, res) => {
    res.render('index', {title: 'the CODE REVIEW'})
})

router.get('/register', (req, res) => {
    res.render('shared/register')
})
router.post('/register', userController.registerUser);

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
            // If not in admin table, try normal user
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

router.get('/chat', (req, res) => {
    res.render('shared/chat')
})

router.get('/logout', (req, res) => {
    res.clearCookie('jwt', { path: '/' });
    res.redirect('/');
});



module.exports = router;