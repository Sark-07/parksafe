import { io, Socket } from 'socket.io-client';
import Constants from 'expo-constants';

const WS_URL = Constants.expoConfig?.extra?.wsUrl || 'http://localhost:3000';

class SocketService {
  private socket: Socket | null = null;

  connect(): void {
    if (this.socket?.connected) return;

    this.socket = io(WS_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('[Socket] Connected:', this.socket?.id);
    });

    this.socket.on('disconnect', (reason) => {
      console.log('[Socket] Disconnected:', reason);
    });

    this.socket.on('connect_error', (err) => {
      console.log('[Socket] Connection error:', err.message);
    });
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
  }

  // ─── Room subscriptions ───────────────────────────────────────────────────────

  subscribePlot(plotId: string): void {
    this.socket?.emit('subscribe_plot', plotId);
  }

  unsubscribePlot(plotId: string): void {
    this.socket?.emit('unsubscribe_plot', plotId);
  }

  subscribeUser(userId: string): void {
    this.socket?.emit('subscribe_user', userId);
  }

  // ─── Event listeners ─────────────────────────────────────────────────────────

  onSlotStatusChanged(callback: (data: {
    plotId: string;
    slotId: string;
    status: string;
    slotLabel: string;
    timestamp: string;
  }) => void): void {
    this.socket?.on('slot_status_changed', callback);
  }

  onBookingConfirmed(callback: (data: any) => void): void {
    this.socket?.on('booking_confirmed', callback);
  }

  onBookingExpiring(callback: (data: {
    bookingId: string;
    minutesRemaining: number;
    timestamp: string;
  }) => void): void {
    this.socket?.on('booking_expiring', callback);
  }

  onPlotCapacityUpdate(callback: (data: {
    plotId: string;
    availableCar: number;
    availableBike: number;
    timestamp: string;
  }) => void): void {
    this.socket?.on('plot_capacity_update', callback);
  }

  onPriceUpdate(callback: (data: any) => void): void {
    this.socket?.on('price_update', callback);
  }

  // ─── Cleanup ──────────────────────────────────────────────────────────────────

  removeAllListeners(): void {
    this.socket?.removeAllListeners();
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }
}

// Singleton
export const socketService = new SocketService();
