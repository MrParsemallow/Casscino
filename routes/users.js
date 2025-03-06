const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello World, From index.js router!');
})

module.exports = router;
