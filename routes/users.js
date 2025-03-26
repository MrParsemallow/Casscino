const express = require ('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);

router.post('/add-user', userController.addUser);
router.post('/delete-user/:id', userController.deleteUser);

module.exports = router;