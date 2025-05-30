const express = require('express');
const adminController = require("../controllers/adminController");
const router = express.Router();


router.get('/', (req,res)=>{
    res.render ('admin/adminHome')
})

// router.get('/')

router.get('/users', adminController.getUsers);

module.exports = router;