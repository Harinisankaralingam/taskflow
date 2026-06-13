const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  updateProfile,
  changePassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const {
  validateRequest,
  registerRules,
  loginRules,
  updateProfileRules,
  changePasswordRules,
} = require('../middleware/validate');

router.post('/register', registerRules, validateRequest, registerUser);
router.post('/login', loginRules, validateRequest, loginUser);
router.post('/logout', protect, logoutUser);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfileRules, validateRequest, updateProfile);
router.put('/change-password', protect, changePasswordRules, validateRequest, changePassword);

module.exports = router;
