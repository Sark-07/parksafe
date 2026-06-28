import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware';
import { sendSuccess } from '../../utils/response';
import { prisma } from '../../config/database';
import { errors } from '../../utils/errors';
import { config } from '../../config';

const router = Router();

// All booking routes require authentication
router.use(authenticate);

// POST /bookings — Create a booking
router.post('/', async (req: Request, res: Response) => {
  const { slotId, plotId, vehicleId, startTime, endTime, durationHours } = req.body;

  // Verify slot is available
  const slot = await prisma.parkingSlot.findUnique({
    where: { id: slotId },
  });

  if (!slot) throw errors.notFound('Parking slot');
  if (slot.status !== 'AVAILABLE') throw errors.conflict('Slot is not available');

  // Get plot for pricing
  const plot = await prisma.parkingPlot.findUnique({
    where: { id: plotId },
  });

  if (!plot) throw errors.notFound('Parking plot');

  // Calculate pricing
  const baseRate = slot.type === 'CAR'
    ? Number(plot.basePriceCar)
    : Number(plot.basePriceBike);

  const baseAmount = baseRate * durationHours;
  const surgeMultiplier = 1.0; // TODO: Calculate from dynamic pricing engine
  const totalAmount = baseAmount * surgeMultiplier;
  const platformFee = totalAmount * (config.platform.feePercent / 100);
  const providerAmount = totalAmount - platformFee;

  // Create booking and update slot status in a transaction
  const booking = await prisma.$transaction(async (tx) => {
    // Mark slot as reserved
    await tx.parkingSlot.update({
      where: { id: slotId },
      data: { status: 'RESERVED' },
    });

    // Create booking
    const newBooking = await tx.booking.create({
      data: {
        clientId: req.user!.id,
        slotId,
        plotId,
        vehicleId,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        durationHours,
        baseAmount,
        surgeMultiplier,
        totalAmount,
        platformFee,
        providerAmount,
      },
      include: {
        slot: true,
        plot: { select: { name: true, address: true } },
      },
    });

    // Create payment record
    await tx.payment.create({
      data: {
        bookingId: newBooking.id,
        amount: totalAmount,
        platformFee,
        providerPayout: providerAmount,
      },
    });

    return newBooking;
  });

  // TODO: Emit slot_status_changed via Socket.io
  // TODO: Send booking confirmation notification

  sendSuccess(res, booking, 201);
});

// GET /bookings — List user's bookings
router.get('/', async (req: Request, res: Response) => {
  const { status, page = '1', limit = '20' } = req.query as Record<string, string>;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const where: any = { clientId: req.user!.id };
  if (status) where.status = status;

  const bookings = await prisma.booking.findMany({
    where,
    include: {
      slot: true,
      plot: {
        select: { name: true, address: true, city: true },
        include: { images: { where: { isPrimary: true }, take: 1 } },
      },
      vehicle: true,
    },
    skip,
    take: limitNum,
    orderBy: { createdAt: 'desc' },
  });

  sendSuccess(res, bookings);
});

// GET /bookings/:id — Get booking details
router.get('/:id', async (req: Request, res: Response) => {
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
    include: {
      slot: true,
      plot: {
        include: { images: true },
      },
      vehicle: true,
      payment: true,
    },
  });

  if (!booking) throw errors.notFound('Booking');
  if (booking.clientId !== req.user!.id && req.user!.role !== 'ADMIN') {
    throw errors.forbidden();
  }

  sendSuccess(res, booking);
});

// PATCH /bookings/:id/cancel — Cancel a booking
router.patch('/:id/cancel', async (req: Request, res: Response) => {
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
    include: { payment: true },
  });

  if (!booking) throw errors.notFound('Booking');
  if (booking.clientId !== req.user!.id) throw errors.forbidden();
  if (booking.status !== 'PENDING' && booking.status !== 'ACTIVE') {
    throw errors.badRequest('Booking cannot be cancelled in its current state');
  }

  // Calculate refund based on cancellation policy
  const now = new Date();
  const startTime = new Date(booking.startTime);
  const minutesBeforeStart = (startTime.getTime() - now.getTime()) / (1000 * 60);

  let refundPercent = 0;
  if (minutesBeforeStart >= 15) {
    refundPercent = 100;
  } else if (minutesBeforeStart >= 5) {
    refundPercent = 50;
  }

  await prisma.$transaction(async (tx) => {
    // Cancel booking
    await tx.booking.update({
      where: { id: req.params.id },
      data: { status: 'CANCELLED' },
    });

    // Free up the slot
    await tx.parkingSlot.update({
      where: { id: booking.slotId },
      data: { status: 'AVAILABLE' },
    });

    // Update payment status if refund needed
    if (refundPercent > 0 && booking.payment) {
      await tx.payment.update({
        where: { id: booking.payment.id },
        data: {
          status: 'REFUNDED',
          metadata: { refundPercent },
        },
      });
    }
  });

  // TODO: Emit slot_status_changed via Socket.io
  // TODO: Send cancellation notification

  sendSuccess(res, {
    message: 'Booking cancelled',
    refundPercent,
  });
});

// PATCH /bookings/:id/complete — Complete a booking
router.patch('/:id/complete', async (req: Request, res: Response) => {
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
  });

  if (!booking) throw errors.notFound('Booking');
  if (booking.clientId !== req.user!.id && req.user!.role !== 'ADMIN') {
    throw errors.forbidden();
  }

  await prisma.$transaction(async (tx) => {
    await tx.booking.update({
      where: { id: req.params.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        payoutStatus: 'PROCESSING',
      },
    });

    await tx.parkingSlot.update({
      where: { id: booking.slotId },
      data: { status: 'AVAILABLE' },
    });

    await tx.payment.update({
      where: { bookingId: req.params.id },
      data: { status: 'SUCCESS' },
    });
  });

  // TODO: Trigger provider payout via Razorpay Route
  // TODO: Emit slot_status_changed via Socket.io
  // TODO: Send completion notification + prompt for review

  sendSuccess(res, { message: 'Booking completed' });
});

export default router;
