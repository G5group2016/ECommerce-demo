import express from 'express';
import { register, login, getMe, updateProfile, addAddress, deleteAddress, verifyOtp } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.post('/address', protect, addAddress);
router.delete('/address/:addressId', protect, deleteAddress);
router.post('/verify-otp', verifyOtp);

// Placeholder social logins
router.post('/social-login', (req, res) => {
  res.status(200).json({ success: true, message: 'OAuth social login successful placeholder' });
});

export default router;
