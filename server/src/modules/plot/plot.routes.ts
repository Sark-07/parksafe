import { Router, Request, Response } from 'express';
import { authenticate, authorize } from '../../middleware';
import { sendSuccess, sendPaginated } from '../../utils/response';
import { prisma } from '../../config/database';
import { errors } from '../../utils/errors';

const router = Router();

// GET /plots — Search nearby parking plots (public, but with location params)
router.get('/', async (req: Request, res: Response) => {
  const {
    lat,
    lng,
    radius = '5000', // meters
    type,
    page = '1',
    limit = '20',
  } = req.query as Record<string, string>;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const where: any = { status: 'APPROVED' };

  if (type === 'CAR') {
    where.totalCarSlots = { gt: 0 };
  } else if (type === 'BIKE') {
    where.totalBikeSlots = { gt: 0 };
  }

  // If lat/lng provided, use raw SQL for PostGIS distance query
  if (lat && lng) {
    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);
    const radiusMeters = parseInt(radius, 10);

    // Use Prisma raw query for geospatial search
    const plots = await prisma.$queryRaw`
      SELECT p.*, 
        ST_Distance(
          ST_MakePoint(p.longitude, p.latitude)::geography,
          ST_MakePoint(${longitude}, ${latitude})::geography
        ) as distance
      FROM parking_plots p
      WHERE p.status = 'APPROVED'
        AND ST_DWithin(
          ST_MakePoint(p.longitude, p.latitude)::geography,
          ST_MakePoint(${longitude}, ${latitude})::geography,
          ${radiusMeters}
        )
      ORDER BY distance ASC
      LIMIT ${limitNum}
      OFFSET ${skip}
    `;

    sendSuccess(res, plots);
    return;
  }

  // Fallback: non-geospatial listing
  const [plots, total] = await Promise.all([
    prisma.parkingPlot.findMany({
      where,
      include: {
        images: { where: { isPrimary: true }, take: 1 },
      },
      skip,
      take: limitNum,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.parkingPlot.count({ where }),
  ]);

  sendPaginated(res, plots, total, pageNum, limitNum);
});

// GET /plots/:id — Get plot details
router.get('/:id', async (req: Request, res: Response) => {
  const plot = await prisma.parkingPlot.findUnique({
    where: { id: req.params.id },
    include: {
      images: { orderBy: { sortOrder: 'asc' } },
      slots: true,
      reviews: {
        include: { user: { select: { id: true, name: true, avatarUrl: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
    },
  });

  if (!plot) throw errors.notFound('Parking plot');

  sendSuccess(res, plot);
});

// POST /plots — Create a new plot (provider only)
router.post('/', authenticate, authorize('PROVIDER'), async (req: Request, res: Response) => {
  const {
    name, address, city, zone, latitude, longitude,
    totalCarSlots, totalBikeSlots, basePriceCar, basePriceBike,
    operatingHours, amenities, parkingLayout,
  } = req.body;

  const plot = await prisma.parkingPlot.create({
    data: {
      providerId: req.user!.id,
      name,
      address,
      city: city || 'Kolkata',
      zone: zone || 'STANDARD',
      latitude,
      longitude,
      totalCarSlots: totalCarSlots || 0,
      totalBikeSlots: totalBikeSlots || 0,
      basePriceCar: basePriceCar || 30,
      basePriceBike: basePriceBike || 10,
      operatingHours,
      amenities,
      parkingLayout,
    },
  });

  sendSuccess(res, plot, 201);
});

// PATCH /plots/:id — Update a plot (owner only)
router.patch('/:id', authenticate, authorize('PROVIDER'), async (req: Request, res: Response) => {
  const plot = await prisma.parkingPlot.findUnique({
    where: { id: req.params.id },
  });

  if (!plot) throw errors.notFound('Parking plot');
  if (plot.providerId !== req.user!.id) throw errors.forbidden();

  const updated = await prisma.parkingPlot.update({
    where: { id: req.params.id },
    data: req.body,
  });

  sendSuccess(res, updated);
});

// GET /plots/:id/slots — Get slots for a plot
router.get('/:id/slots', async (req: Request, res: Response) => {
  const slots = await prisma.parkingSlot.findMany({
    where: { plotId: req.params.id },
    orderBy: [{ rowIndex: 'asc' }, { colIndex: 'asc' }],
  });

  sendSuccess(res, slots);
});

// POST /plots/:id/slots — Bulk create slots (provider only)
router.post('/:id/slots', authenticate, authorize('PROVIDER'), async (req: Request, res: Response) => {
  const { slots } = req.body as {
    slots: Array<{
      slotLabel: string;
      type: 'CAR' | 'BIKE';
      rowIndex: number;
      colIndex: number;
    }>;
  };

  const plot = await prisma.parkingPlot.findUnique({
    where: { id: req.params.id },
  });

  if (!plot) throw errors.notFound('Parking plot');
  if (plot.providerId !== req.user!.id) throw errors.forbidden();

  const created = await prisma.parkingSlot.createMany({
    data: slots.map((s) => ({
      plotId: req.params.id,
      ...s,
    })),
  });

  sendSuccess(res, { count: created.count }, 201);
});

export default router;
