const express = require ('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.get('/:id', userController.getUser);
router.get('/edit-user/:id',userController.editUser);
router.get('/edit-profile/:id', userController.editUserForm);

router.post('/edit-profile/:id', userController.editUser);


module.exports = router;