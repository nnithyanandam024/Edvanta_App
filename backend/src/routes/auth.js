const express = require('express');
const router = express.Router();
const { login, googleLogin, logout, getCurrentUser } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Login route
router.post('/login', login);

// Google OAuth route
router.post('/google', googleLogin);

// Logout route
router.post('/logout', authMiddleware, logout);

// Get current user route
router.get('/me', authMiddleware, getCurrentUser);

module.exports = router;