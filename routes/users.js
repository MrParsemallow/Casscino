const express = require ('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.get('/edit-user/:id',userController.editUser);
router.get('/edit-profile/:id', userController.editUserForm);


router.post('/add-user', userController.addUser);
router.post('/delete-user/:id', userController.deleteUser);
router.post('/edit-profile/:id', userController.editUser);


router.post('/edit-user/:id', userController.updateUser);

module.exports = router;