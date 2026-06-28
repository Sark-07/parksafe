import { Server as HttpServer } from 'http';
import { Server as SocketServer, Socket } from 'socket.io';
import { logger } from '../utils/logger';

let io: SocketServer | null = null;

export function initSocket(httpServer: HttpServer): SocketServer {
  io = new SocketServer(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  io.on('connection', (socket: Socket) => {
    logger.debug(`Socket connected: ${socket.id}`);

    // Join a plot room to receive real-time slot updates
    socket.on('subscribe_plot', (plotId: string) => {
      socket.join(`plot:${plotId}`);
      logger.debug(`Socket ${socket.id} joined plot:${plotId}`);
    });

    // Leave a plot room
    socket.on('unsubscribe_plot', (plotId: string) => {
      socket.leave(`plot:${plotId}`);
      logger.debug(`Socket ${socket.id} left plot:${plotId}`);
    });

    // Join user's personal notification channel
    socket.on('subscribe_user', (userId: string) => {
      socket.join(`user:${userId}`);
      logger.debug(`Socket ${socket.id} joined user:${userId}`);
    });

    socket.on('disconnect', (reason) => {
      logger.debug(`Socket disconnected: ${socket.id} — ${reason}`);
    });
  });

  logger.info('Socket.io server initialized');
  return io;
}

export function getIO(): SocketServer {
  if (!io) throw new Error('Socket.io not initialized');
  return io;
}

// ─── Emitter functions ──────────────────────────────────────────────────────────

export function emitSlotStatusChanged(
  plotId: string,
  slotId: string,
  status: string,
  slotLabel: string
): void {
  if (!io) return;
  io.to(`plot:${plotId}`).emit('slot_status_changed', {
    plotId,
    slotId,
    status,
    slotLabel,
    timestamp: new Date().toISOString(),
  });
}

export function emitBookingConfirmed(
  userId: string,
  bookingData: Record<string, unknown>
): void {
  if (!io) return;
  io.to(`user:${userId}`).emit('booking_confirmed', {
    ...bookingData,
    timestamp: new Date().toISOString(),
  });
}

export function emitBookingExpiring(
  userId: string,
  bookingId: string,
  minutesRemaining: number
): void {
  if (!io) return;
  io.to(`user:${userId}`).emit('booking_expiring', {
    bookingId,
    minutesRemaining,
    timestamp: new Date().toISOString(),
  });
}

export function emitPlotCapacityUpdate(
  plotId: string,
  availableCar: number,
  availableBike: number
): void {
  if (!io) return;
  io.to(`plot:${plotId}`).emit('plot_capacity_update', {
    plotId,
    availableCar,
    availableBike,
    timestamp: new Date().toISOString(),
  });
}

export function emitPriceUpdate(
  plotId: string,
  priceData: Record<string, unknown>
): void {
  if (!io) return;
  io.to(`plot:${plotId}`).emit('price_update', {
    plotId,
    ...priceData,
    timestamp: new Date().toISOString(),
  });
}
