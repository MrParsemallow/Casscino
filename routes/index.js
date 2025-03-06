const express = require('express');
const req = require("express/lib/request");
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello World, From index.js router!');
})

router.get('/example/b', function (req, res, next) {
    console.log('the response will be sent by the next function ...')
    next()
}, function (req, res, next) {
    res.send('Hello from B!')
});

// an array of callback functions
const cbC1 = function (req, res, next) {
    console.log('cbC1')
    next()
}
const cbC2 = function (req, res, next) {
    console.log('cbC2')
    next()
}
const cbC3 = function (req, res, next) {
    res.send('Hello from C! (cbC3)')
}
router.get('/example/c', [cbC1, cbC2, cbC3])

// a combination of independent functions and arrays of functions
const cbD1 = function (req, res, next) {
    console.log('cbD1')
    next()
};
const cbD2 = function (req, res, next) {
    console.log('cbD2')
    next()
};
router.get('/example/d', [cbD1, cbD2], function (req, res, next) {
    console.log('the response will be sent by the next function ...')
    next()
}, function cbD3 (req, res) {
    res.send('Hello from D! (function cbD3)')
})

router.get('/:id', (req, res) => {
    console.log(req.params);
    res.send('Respond with the infos for the user with id ' + req.params.id);
});

router.post("/", (req, res) => {
    console.log(req.body);
    res.send("Received a Post request")
})

module.exports = router;
