const express = require('express');
const {
  register,
  login,
  updateProfile,
  getCurrentUser, // <-- ✅ import new controller
} = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.put('/update-profile', auth, updateProfile);
router.get('/me', auth, getCurrentUser); // ✅ new route to fetch user on page refresh

module.exports = router;
