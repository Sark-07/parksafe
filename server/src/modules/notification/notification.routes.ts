import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware';
import { sendSuccess } from '../../utils/response';
import { prisma } from '../../config/database';

const router = Router();

router.use(authenticate);

// GET /notifications — List user's notifications
router.get('/', async (req: Request, res: Response) => {
  const { page = '1', limit = '30', unreadOnly } = req.query as Record<string, string>;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const where: any = { userId: req.user!.id };
  if (unreadOnly === 'true') where.isRead = false;

  const [notifications, unreadCount] = await Promise.all([
    prisma.notification.findMany({
      where,
      skip,
      take: limitNum,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.notification.count({
      where: { userId: req.user!.id, isRead: false },
    }),
  ]);

  sendSuccess(res, notifications, 200, { unreadCount });
});

// PATCH /notifications/:id/read — Mark notification as read
router.patch('/:id/read', async (req: Request, res: Response) => {
  await prisma.notification.update({
    where: { id: req.params.id, userId: req.user!.id },
    data: { isRead: true },
  });

  sendSuccess(res, { message: 'Marked as read' });
});

// PATCH /notifications/read-all — Mark all notifications as read
router.patch('/read-all', async (req: Request, res: Response) => {
  await prisma.notification.updateMany({
    where: { userId: req.user!.id, isRead: false },
    data: { isRead: true },
  });

  sendSuccess(res, { message: 'All notifications marked as read' });
});

export default router;
