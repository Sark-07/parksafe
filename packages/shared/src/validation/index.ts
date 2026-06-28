import { z } from 'zod';

// ─── Auth Schemas ───────────────────────────────────────────────────────────────

export const sendOtpSchema = z.object({
  phone: z.string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number too long')
    .regex(/^\+?[1-9]\d{9,14}$/, 'Invalid phone number format'),
});

export const verifyOtpSchema = z.object({
  phone: z.string().regex(/^\+?[1-9]\d{9,14}$/),
  otp: z.string().length(6, 'OTP must be 6 digits'),
  deviceId: z.string().optional(),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

// ─── User Schemas ───────────────────────────────────────────────────────────────

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
  avatarUrl: z.string().url().optional(),
});

export const addVehicleSchema = z.object({
  type: z.enum(['TWO_WHEELER', 'FOUR_WHEELER']),
  registrationNumber: z.string()
    .min(4, 'Invalid registration number')
    .max(20)
    .transform((v) => v.toUpperCase()),
  make: z.string().max(50).optional(),
  model: z.string().max(50).optional(),
  color: z.string().max(30).optional(),
});

// ─── Plot Schemas ───────────────────────────────────────────────────────────────

export const createPlotSchema = z.object({
  name: z.string().min(3).max(200),
  address: z.string().min(5).max(500),
  city: z.string().default('Kolkata'),
  zone: z.enum(['POSH', 'STANDARD', 'SUBURBAN']).default('STANDARD'),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  totalCarSlots: z.number().int().min(0).default(0),
  totalBikeSlots: z.number().int().min(0).default(0),
  basePriceCar: z.number().min(0).default(30),
  basePriceBike: z.number().min(0).default(10),
  operatingHours: z.record(z.object({
    open: z.string().regex(/^\d{2}:\d{2}$/),
    close: z.string().regex(/^\d{2}:\d{2}$/),
  })).optional(),
  amenities: z.object({
    cctv: z.boolean().optional(),
    covered: z.boolean().optional(),
    security: z.boolean().optional(),
    evCharging: z.boolean().optional(),
    wheelchairAccessible: z.boolean().optional(),
    valetParking: z.boolean().optional(),
  }).optional(),
  parkingLayout: z.any().optional(),
});

export const searchPlotsSchema = z.object({
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  radius: z.coerce.number().int().min(100).max(50000).default(5000),
  type: z.enum(['CAR', 'BIKE']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const createSlotsSchema = z.object({
  slots: z.array(z.object({
    slotLabel: z.string().min(1).max(10),
    type: z.enum(['CAR', 'BIKE']),
    rowIndex: z.number().int().min(0),
    colIndex: z.number().int().min(0),
  })).min(1, 'At least one slot required'),
});

// ─── Booking Schemas ────────────────────────────────────────────────────────────

export const createBookingSchema = z.object({
  slotId: z.string().uuid(),
  plotId: z.string().uuid(),
  vehicleId: z.string().uuid(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  durationHours: z.number().int().min(1).max(24),
});

// ─── Review Schemas ─────────────────────────────────────────────────────────────

export const createReviewSchema = z.object({
  plotId: z.string().uuid(),
  bookingId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

// ─── Pricing Schemas ────────────────────────────────────────────────────────────

export const calculatePriceSchema = z.object({
  vehicleType: z.enum(['CAR', 'BIKE']),
  zoneTier: z.enum(['POSH', 'STANDARD', 'SUBURBAN']),
  durationHours: z.number().int().min(1).max(24),
  currentOccupancyPercent: z.number().min(0).max(100),
  hour: z.number().int().min(0).max(23),
  isWeekend: z.boolean(),
  occasionMultiplier: z.number().min(1).max(5).optional(),
});

// ─── Support Schemas ────────────────────────────────────────────────────────────

export const createTicketSchema = z.object({
  bookingId: z.string().uuid().optional(),
  category: z.enum(['BOOKING', 'PAYMENT', 'SAFETY', 'GENERAL']),
  subject: z.string().min(5).max(200),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
});

export const reportIncidentSchema = z.object({
  bookingId: z.string().uuid().optional(),
  plotId: z.string().uuid().optional(),
  category: z.enum(['LOST_ITEM', 'THEFT', 'FRAUD', 'VEHICLE_DAMAGE', 'HARASSMENT', 'OTHER']),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).default('MEDIUM'),
  description: z.string().min(10).max(2000),
  incidentTime: z.string().datetime().optional(),
});

// ─── Export inferred types ──────────────────────────────────────────────────────

export type SendOtpInput = z.infer<typeof sendOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type AddVehicleInput = z.infer<typeof addVehicleSchema>;
export type CreatePlotInput = z.infer<typeof createPlotSchema>;
export type SearchPlotsInput = z.infer<typeof searchPlotsSchema>;
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type CalculatePriceInput = z.infer<typeof calculatePriceSchema>;
export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type ReportIncidentInput = z.infer<typeof reportIncidentSchema>;
