const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get("/", (req, res) => {
    res.render('index', {title: 'the CODE REVIEW'})
})

router.get('/login', (req, res) => {
    res.render('shared/login')
})

router.get('/register', (req, res) => {
    res.render('shared/register')
})
router.post('/register', userController.registerUser);



//POST to "/" = index router
router.post("/", (req, res) => {
    console.log(req.body);
    res.send("Received a POST request")
})


router.get('/chat', (req, res) => {
    res.render('shared/chat')
})


module.exports = router;