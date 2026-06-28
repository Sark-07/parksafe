import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware';
import { sendSuccess } from '../../utils/response';
import { prisma } from '../../config/database';
import { errors } from '../../utils/errors';

const router = Router();

router.use(authenticate);

// POST /support/tickets — Create a support ticket
router.post('/tickets', async (req: Request, res: Response) => {
  const { bookingId, category, subject, priority } = req.body;

  const ticket = await prisma.supportTicket.create({
    data: {
      userId: req.user!.id,
      bookingId,
      category,
      subject,
      priority: priority || 'MEDIUM',
    },
  });

  // TODO: Create Chatwoot conversation and link

  sendSuccess(res, ticket, 201);
});

// GET /support/tickets — List user's tickets
router.get('/tickets', async (req: Request, res: Response) => {
  const tickets = await prisma.supportTicket.findMany({
    where: { userId: req.user!.id },
    include: {
      booking: {
        select: { id: true, status: true, plotId: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  sendSuccess(res, tickets);
});

// GET /support/tickets/:id — Get ticket details
router.get('/tickets/:id', async (req: Request, res: Response) => {
  const ticket = await prisma.supportTicket.findUnique({
    where: { id: req.params.id },
    include: {
      booking: true,
    },
  });

  if (!ticket) throw errors.notFound('Support ticket');
  if (ticket.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
    throw errors.forbidden();
  }

  sendSuccess(res, ticket);
});

// POST /support/incidents — Report a safety incident
router.post('/incidents', async (req: Request, res: Response) => {
  const {
    bookingId, plotId, category, severity,
    description, incidentTime,
  } = req.body;

  const incident = await prisma.safetyIncident.create({
    data: {
      reportedBy: req.user!.id,
      bookingId,
      plotId,
      category,
      severity: severity || 'MEDIUM',
      description,
      incidentTime: incidentTime ? new Date(incidentTime) : new Date(),
      dataExpiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
    },
  });

  // TODO: Create CRITICAL priority Chatwoot conversation
  // TODO: Send push notification with incident ID
  // TODO: Auto-escalate for CRITICAL severity

  sendSuccess(res, incident, 201);
});

// GET /support/incidents — List user's incidents
router.get('/incidents', async (req: Request, res: Response) => {
  const incidents = await prisma.safetyIncident.findMany({
    where: { reportedBy: req.user!.id },
    orderBy: { reportedAt: 'desc' },
  });

  sendSuccess(res, incidents);
});

export default router;
