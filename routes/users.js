const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController')


router.get('/', (req,res)=>{
    res.render('user/userHome')
})

router.get('/userProfile', (req,res)=>{
    res.render('user/userProfile')
})


//router.get('/', userController.getUsers)
router.get('/:id', userController.getUserById)

router.get('/:id/edit', userController.editUser)
//we need to update, hence post
router.post('/:id', userController.updateUser)

router.get("/:id", (req, res) => {
    console.log(req.params);
    res.send("responding with the infos for user with id:" + req.params.id)
});

module.exports = router;