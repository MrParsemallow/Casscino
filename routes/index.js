const express = require('express');
const router = express.Router();

router.get("/", (req, res) => {
    res.render('index', {title: 'the CODE REVIEW'})
});

router.get("/example/b", function (req, res, next) {
    console.log("the response will be sent by the next function...");
    next();
}, function (req, res) {
    res.send("Hello from example b!");
});

//POST to "/" = index router
router.post("/", (req, res) => {
    console.log(req.body);
    res.send("Received a POST request")
})

//set a cookie
router.get('/cookies', (req, res) => {
// Read cookies
    let counter = req.cookies['visitCounter'];
    console.log("Current counter value: " + counter);
    if (isNaN(counter)) counter = 0;
    counter++;
    console.log("New counter value: " + counter);
// Set cookie
    res.cookie("visitCounter", counter, {maxAge: 2 * 60 * 60 * 1000});
    res.send('Cookie was set to ' + counter);
});

router.get('/chat', (req, res) => {
    res.render('chat')
})


module.exports = router;