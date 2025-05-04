const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const authenticationService = require('../services/authentication.js');

// ✅ Protect ALL admin routes with authenticationService.authenticateJWTForAdmin

// Admin dashboard: view all users
router.get('/overview', adminController.getUsers);

// API: get admin's decoded user info (used for frontend checks, etc.)
router.get('/api/data', authenticationService.authenticateJWTForAdmin, (req, res) => {
    res.json({
        message: 'Welcome, admin!',
        user: req.user
    });
});

// Add a user (admin-only)
router.post('/add-user', authenticationService.authenticateJWTForAdmin, adminController.addUser);

// Delete a user (admin-only)
router.post('/delete-user/:id', authenticationService.authenticateJWTForAdmin, adminController.deleteUser);

// Update an existing user (admin-only)
router.post('/edit-user/:id', authenticationService.authenticateJWTForAdmin, adminController.updateUser);

// Render edit form for a user (admin-only)
router.get('/edit-user/:id', adminController.editUser);

module.exports = router;
