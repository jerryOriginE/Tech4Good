// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const { login, register, getUsers, getProfile, updateProfile, ensureAdminUser, deleteUser } = require('../controllers/authController');
const {upload} = require('../controllers/authController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// Ensure admin user exists on server start
ensureAdminUser();

// Auth routes
router.post('/login', login);
router.post('/register', register);
router.get('/profile', authenticate, getProfile);
router.get('/users', authenticate, authorize('admin', 'mentor'), getUsers);
router.put('/profile/update', authenticate, updateProfile);
router.delete('/users/:id', authenticate, authorize('admin'), deleteUser);

router.get('/health', (_, res) => {
  res.status(200).json({ status: 'ok' });
});

module.exports = router;
