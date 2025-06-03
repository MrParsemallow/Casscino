const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const userModel = require('../models/userModel')
const authenticationService = require('../services/authentication')

router.get("/", (req, res) => {
    res.render('index', {title: 'the CODE REVIEW'})
})

router.route('/register')
    .get((req, res) => {
        res.render('shared/register');
    })
    .post(userController.registerUser);

router.route('/login')
    .get((req, res, next) => {
        //if ther is an error we load error in the URL and we can load a frontend message containing 'username or password wrong)
        res.render('shared/login', { error: req.query.error === 'true' });
    })
    .post(async (req, res, next) => {
            try {
                const users = await userModel.getAllUsers();

                // Authenticate as normal user
                return await authenticationService.authenticateUser(req.body, users, res);

            } catch (userErr) {
                // Something went wrong with user lookup or auth
                res.status(500)
                next(userErr);
            }
    });

router.get('/logout', (req, res) => {
    res.clearCookie('jwt', { path: '/' });
    res.redirect('/');
});



module.exports = router;