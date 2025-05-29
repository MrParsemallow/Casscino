const express = require('express');
const router = express.Router();

router.get("/", (req, res) => {
    res.render('index', {title: 'the CODE REVIEW'})
})

router.get('/login', (req, res) => {
    res.render('shared/login')
})

router.get('/register', (req, res) => {
    res.render('shared/register')
})

//POST to "/" = index router
router.post("/", (req, res) => {
    console.log(req.body);
    res.send("Received a POST request")
})


router.get('/chat', (req, res) => {
    res.render('chat')
})


module.exports = router;