// ─── User Types ─────────────────────────────────────────────────────────────────

export type UserRole = 'CLIENT' | 'PROVIDER' | 'ADMIN';

export interface User {
  id: string;
  phone: string;
  name: string | null;
  email: string | null;
  role: UserRole;
  avatarUrl: string | null;
  isVerified: boolean;
  createdAt: string;
}

// ─── Vehicle Types ──────────────────────────────────────────────────────────────

export type VehicleType = 'TWO_WHEELER' | 'FOUR_WHEELER';

export interface Vehicle {
  id: string;
  userId: string;
  type: VehicleType;
  registrationNumber: string;
  make: string | null;
  model: string | null;
  color: string | null;
}

// ─── Parking Plot Types ─────────────────────────────────────────────────────────

export type PlotStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
export type ZoneTier = 'POSH' | 'STANDARD' | 'SUBURBAN';

export interface OperatingHours {
  [day: string]: { open: string; close: string } | undefined;
}

export interface Amenities {
  cctv?: boolean;
  covered?: boolean;
  security?: boolean;
  evCharging?: boolean;
  wheelchairAccessible?: boolean;
  valetParking?: boolean;
}

export interface ParkingPlot {
  id: string;
  providerId: string;
  name: string;
  address: string;
  city: string;
  zone: ZoneTier;
  latitude: number;
  longitude: number;
  totalCarSlots: number;
  totalBikeSlots: number;
  basePriceCar: number;
  basePriceBike: number;
  operatingHours: OperatingHours | null;
  amenities: Amenities | null;
  status: PlotStatus;
  rating: number;
  reviewCount: number;
  createdAt: string;
  // Computed
  distance?: number;
  images?: PlotImage[];
}

export interface PlotImage {
  id: string;
  url: string;
  isPrimary: boolean;
  sortOrder: number;
}

// ─── Parking Slot Types ─────────────────────────────────────────────────────────

export type SlotType = 'CAR' | 'BIKE';
export type SlotStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'MAINTENANCE';

export interface ParkingSlot {
  id: string;
  plotId: string;
  slotLabel: string;
  type: SlotType;
  rowIndex: number;
  colIndex: number;
  status: SlotStatus;
}

// ─── Booking Types ──────────────────────────────────────────────────────────────

export type BookingStatus = 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED';
export type PayoutStatus = 'PENDING' | 'PROCESSING' | 'PAID';

export interface Booking {
  id: string;
  clientId: string;
  slotId: string;
  plotId: string;
  vehicleId: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  baseAmount: number;
  surgeMultiplier: number;
  totalAmount: number;
  platformFee: number;
  providerAmount: number;
  status: BookingStatus;
  payoutStatus: PayoutStatus;
  completedAt: string | null;
  createdAt: string;
  // Relations
  slot?: ParkingSlot;
  plot?: ParkingPlot;
  vehicle?: Vehicle;
}

// ─── Payment Types ──────────────────────────────────────────────────────────────

export type PaymentStatus = 'INITIATED' | 'SUCCESS' | 'FAILED' | 'REFUNDED';

export interface Payment {
  id: string;
  bookingId: string;
  razorpayPaymentId: string | null;
  razorpayOrderId: string | null;
  amount: number;
  platformFee: number;
  providerPayout: number;
  status: PaymentStatus;
}

// ─── Review Types ───────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  userId: string;
  plotId: string;
  bookingId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  user?: Pick<User, 'id' | 'name' | 'avatarUrl'>;
}

// ─── Notification Types ─────────────────────────────────────────────────────────

export type NotificationType = 'BOOKING' | 'PAYMENT' | 'PROMO' | 'SUPPORT' | 'SAFETY' | 'SYSTEM';
export type NotificationChannel = 'IN_APP' | 'PUSH';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  channel: NotificationChannel;
  isRead: boolean;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

// ─── Support Types ──────────────────────────────────────────────────────────────

export type TicketCategory = 'BOOKING' | 'PAYMENT' | 'SAFETY' | 'GENERAL';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface SupportTicket {
  id: string;
  userId: string;
  bookingId: string | null;
  chatwootConversationId: string | null;
  category: TicketCategory;
  status: TicketStatus;
  priority: TicketPriority;
  subject: string;
  createdAt: string;
  resolvedAt: string | null;
}

// ─── Safety Types ───────────────────────────────────────────────────────────────

export type IncidentCategory = 'LOST_ITEM' | 'THEFT' | 'FRAUD' | 'VEHICLE_DAMAGE' | 'HARASSMENT' | 'OTHER';
export type IncidentSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type IncidentStatus = 'REPORTED' | 'INVESTIGATING' | 'EVIDENCE_COLLECTED' | 'RESOLVED' | 'ESCALATED';

export interface SafetyIncident {
  id: string;
  reportedBy: string;
  bookingId: string | null;
  plotId: string | null;
  category: IncidentCategory;
  severity: IncidentSeverity;
  status: IncidentStatus;
  description: string;
  incidentTime: string | null;
  reportedAt: string;
}

// ─── Pricing Types ──────────────────────────────────────────────────────────────

export interface PriceBreakdown {
  baseRate: number;
  surgeMultiplier: number;
  hourlyRate: number;
  totalAmount: number;
  platformFee: number;
  providerAmount: number;
  breakdown: {
    zoneMultiplier: number;
    demandMultiplier: number;
    timeMultiplier: number;
    occasionMultiplier: number;
  };
  durationHours: number;
  vehicleType: SlotType;
  capped: boolean;
}

// ─── API Response Types ─────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

// ─── Socket Event Types ─────────────────────────────────────────────────────────

export interface SlotStatusChangedEvent {
  plotId: string;
  slotId: string;
  status: SlotStatus;
  slotLabel: string;
  timestamp: string;
}

export interface BookingConfirmedEvent {
  bookingId: string;
  plotName: string;
  slotLabel: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  timestamp: string;
}

export interface BookingExpiringEvent {
  bookingId: string;
  minutesRemaining: number;
  timestamp: string;
}

export interface PlotCapacityUpdateEvent {
  plotId: string;
  availableCar: number;
  availableBike: number;
  timestamp: string;
}
