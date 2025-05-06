const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const authenticationService = require('../services/authentication.js');

// ✅ Protect ALL admin routes with authenticationService.authenticateJWTForAdmin
router.use(authenticationService.authenticateJWTForAdmin)

// Admin dashboard: view all users
router.get('/overview', adminController.getUsers);

// Add a user (admin-only)
router.post('/add-user', adminController.addUser);

// Delete a user (admin-only)
router.post('/delete-user/:id', adminController.deleteUser);

// Update an existing user (admin-only)
router.post('/edit-user/:id', adminController.updateUser);

// Render edit form for a user (admin-only)
router.get('/edit-user/:id', adminController.editUser);

module.exports = router;
