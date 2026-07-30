import { Router } from 'express';
import {
  handleSignup,
  handleLogin,
  handleLogout,
  handleForgotPassword,
  handleResetPassword,
  handleGetMe,
  handleGoogleAuth,
  handleGetSession,
  handleUpdateProfile,
} from '../controllers/authController';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.post('/signup', handleSignup);
router.post('/login', handleLogin);
router.post('/logout', requireAuth, handleLogout);
router.post('/forgot-password', handleForgotPassword);
router.post('/reset-password', requireAuth, handleResetPassword);
router.get('/me', requireAuth, handleGetMe);
router.post('/google', handleGoogleAuth);
router.get('/session', requireAuth, handleGetSession);
router.put('/profile', requireAuth, handleUpdateProfile);

export default router;
