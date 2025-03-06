const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello World! From the users.js router')
})

module.exports = router;