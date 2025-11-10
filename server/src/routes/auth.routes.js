const { Router } = require('express');
const bcrypt = require('bcryptjs');
const passport = require('../config/passport');
const { signup, login, googleCallback } = require('../controllers/auth.controller');
const { User } = require('../models/User'); // ✅ Correct import for your model

const router = Router();

// --------------------
// 🔹 Regular Auth Routes
// --------------------
router.post('/signup', signup);
router.post('/login', login);

// --------------------
// 🔹 Google OAuth Routes
// --------------------
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: true,
  })
);

router.get(
  '/google/callback',
  (req, res, next) => {
    passport.authenticate('google', {
      failureRedirect: `${process.env.CLIENT_URL || 'http://localhost:5173'}/login?error=google_auth_failed`,
      session: true,
    })(req, res, next);
  },
  googleCallback
);

// --------------------
// 🔹 TEMPORARY ADMIN CREATION ROUTE
// --------------------
// ⚠️ Use once to create the admin user, then remove this route for security.
router.post('/create-admin', async (req, res) => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@nerdshub.co.in' });
    if (existingAdmin) {
      return res.status(400).json({ message: '⚠️ Admin already exists.' });
    }

    const hashedPassword = await bcrypt.hash('Admin123!', 10);

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@nerdshub.co.in',
      passwordHash: hashedPassword, // ✅ matches your schema
      role: 'admin',
    });

    await adminUser.save();

    res.status(201).json({
      message: '✅ Admin user created successfully!',
      email: 'admin@nerdshub.co.in',
      password: 'Admin123!',
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({
      message: '❌ Error creating admin',
      error: error.message,
    });
  }
});

// --------------------
module.exports = router;
