const express = require ('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getUsers);
router.get('/edit-profile/:id', userController.editUserForm);  // First, match edit profile
router.get('/:id', userController.getUser);  // Then match single user


router.post('/add-user', userController.addUser);
router.post('/delete-user/:id', userController.deleteUser);
router.post('/edit-profile/:id', userController.editUser);



module.exports = router;