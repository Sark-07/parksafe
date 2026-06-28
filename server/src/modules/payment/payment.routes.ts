import { Router, Request, Response } from 'express';
import { sendSuccess } from '../../utils/response';

const router = Router();

// POST /payments/create-order — Create Razorpay order
router.post('/create-order', async (req: Request, res: Response) => {
  // TODO: Integrate Razorpay SDK to create order
  sendSuccess(res, { message: 'Payment order creation endpoint' });
});

// POST /payments/verify — Verify Razorpay payment signature
router.post('/verify', async (req: Request, res: Response) => {
  // TODO: Verify Razorpay signature, update payment status
  sendSuccess(res, { message: 'Payment verification endpoint' });
});

// POST /payments/webhook — Razorpay webhook handler
router.post('/webhook', async (req: Request, res: Response) => {
  // TODO: Handle Razorpay webhook events (payment.captured, refund.processed, etc.)
  sendSuccess(res, { message: 'Webhook received' });
});

export default router;
