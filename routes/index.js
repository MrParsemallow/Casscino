const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello World! From the index.js router')
})
// ----------------------
// Example B
router.get('/example/b',function (req, res, next){
    console.log('the response will be sent by the next function...');
    next(); // execute next function
}, function(req, res, next){
    res.send('Hello from example B!');
})
// ------------------
// Example C
const cbC1 = function(req, res, next){
    console.log('cbC1')
    next();
}
const cbC2 = function(req, res, next){
    console.log('cbC2')
    next();
}
const cbC3 = function(req, res, next){
    res.send("Hello from example C! (cbC3)")
}

router.get('/example/c',[cbC1, cbC2, cbC3]);

// --------------------
// Example D
const cbD1 = function(req, res, next){
    console.log('cbD1')
    next();
}

const cbD2 = function(req, res, next){
    console.log('cbD2')
    next();
}

router.get('/example/d',[cbD1, cbD2], function(req, res, next){
    console.log('the response will be sent by the next function...');
    next();
}, function cbD3(req, res){
    res.send('Hello from example D! (cbD3)');
});

// --------------------
// Request parameters

router.get('/:id', (req, res) => {
    console.log(req.params);
    res.send('Responding with the infos for the user with id: ' + req.params.id)
})

// -------------------
// Defining a new POST request

router.post('/', (req, res) => {
    console.log(req.body);
    res.send('Received a POST request');
})
module.exports = router;

