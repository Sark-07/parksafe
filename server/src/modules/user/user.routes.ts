import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware';
import { sendSuccess } from '../../utils/response';
import { prisma } from '../../config/database';

const router = Router();

// All user routes require authentication
router.use(authenticate);

// GET /users/me — Get current user profile
router.get('/me', async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    include: { vehicles: true },
  });

  sendSuccess(res, user);
});

// PATCH /users/me — Update current user profile
router.patch('/me', async (req: Request, res: Response) => {
  const { name, email, avatarUrl } = req.body;

  const user = await prisma.user.update({
    where: { id: req.user!.id },
    data: { name, email, avatarUrl },
  });

  sendSuccess(res, user);
});

// POST /users/me/vehicles — Add a vehicle
router.post('/me/vehicles', async (req: Request, res: Response) => {
  const { type, registrationNumber, make, model, color } = req.body;

  const vehicle = await prisma.vehicle.create({
    data: {
      userId: req.user!.id,
      type,
      registrationNumber,
      make,
      model,
      color,
    },
  });

  sendSuccess(res, vehicle, 201);
});

// GET /users/me/vehicles — List user's vehicles
router.get('/me/vehicles', async (req: Request, res: Response) => {
  const vehicles = await prisma.vehicle.findMany({
    where: { userId: req.user!.id },
  });

  sendSuccess(res, vehicles);
});

// DELETE /users/me/vehicles/:vehicleId — Remove a vehicle
router.delete('/me/vehicles/:vehicleId', async (req: Request, res: Response) => {
  await prisma.vehicle.delete({
    where: { id: req.params.vehicleId, userId: req.user!.id },
  });

  sendSuccess(res, { message: 'Vehicle removed' });
});

export default router;
