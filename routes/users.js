const express = require ('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.get('/edit-profile/:id', userController.editUserForm);


router.post('/add-user', userController.addUser);
router.post('/delete-user/:id', userController.deleteUser);
router.post('/edit-profile/:id', userController.editUser);



module.exports = router;