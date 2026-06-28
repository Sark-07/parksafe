import { Router, Request, Response } from 'express';
import { sendSuccess } from '../../utils/response';

const router = Router();

// POST /auth/send-otp — Send OTP to phone number
router.post('/send-otp', async (req: Request, res: Response) => {
  // TODO: Integrate Firebase Phone Auth / MSG91
  sendSuccess(res, { message: 'OTP sent successfully' });
});

// POST /auth/verify-otp — Verify OTP and issue tokens
router.post('/verify-otp', async (req: Request, res: Response) => {
  // TODO: Verify OTP, create/find user, issue JWT + refresh token
  sendSuccess(res, { message: 'OTP verification endpoint' });
});

// POST /auth/refresh — Refresh access token
router.post('/refresh', async (req: Request, res: Response) => {
  // TODO: Validate refresh token, rotate, issue new access token
  sendSuccess(res, { message: 'Token refresh endpoint' });
});

// POST /auth/logout — Invalidate refresh token
router.post('/logout', async (req: Request, res: Response) => {
  // TODO: Delete refresh token from DB
  sendSuccess(res, { message: 'Logout endpoint' });
});

export default router;
