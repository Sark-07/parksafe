import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware';
import { sendSuccess } from '../../utils/response';
import { prisma } from '../../config/database';
import { errors } from '../../utils/errors';

const router = Router();

// POST /reviews — Create a review
router.post('/', authenticate, async (req: Request, res: Response) => {
  const { plotId, bookingId, rating, comment } = req.body;

  // Verify booking belongs to user and is completed
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) throw errors.notFound('Booking');
  if (booking.clientId !== req.user!.id) throw errors.forbidden();
  if (booking.status !== 'COMPLETED') {
    throw errors.badRequest('Can only review completed bookings');
  }

  // Check if already reviewed
  const existing = await prisma.review.findUnique({
    where: { bookingId },
  });
  if (existing) throw errors.conflict('Booking already reviewed');

  const review = await prisma.$transaction(async (tx) => {
    const newReview = await tx.review.create({
      data: {
        userId: req.user!.id,
        plotId,
        bookingId,
        rating,
        comment,
      },
    });

    // Update plot rating
    const { _avg, _count } = await tx.review.aggregate({
      where: { plotId },
      _avg: { rating: true },
      _count: true,
    });

    await tx.parkingPlot.update({
      where: { id: plotId },
      data: {
        rating: _avg.rating || 0,
        reviewCount: _count,
      },
    });

    return newReview;
  });

  sendSuccess(res, review, 201);
});

// GET /reviews/plot/:plotId — Get reviews for a plot
router.get('/plot/:plotId', async (req: Request, res: Response) => {
  const reviews = await prisma.review.findMany({
    where: { plotId: req.params.plotId },
    include: {
      user: { select: { id: true, name: true, avatarUrl: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  sendSuccess(res, reviews);
});

export default router;
