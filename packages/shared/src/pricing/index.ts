/**
 * ParkSafe Dynamic Pricing Engine
 *
 * final_price = base_rate × zone_multiplier × demand_multiplier × time_multiplier × occasion_multiplier
 *
 * Shared between client (for preview) and server (for actual calculation).
 */

export type VehicleSlotType = 'CAR' | 'BIKE';
export type Zone = 'POSH' | 'STANDARD' | 'SUBURBAN';

export interface PricingInput {
  vehicleType: VehicleSlotType;
  zoneTier: Zone;
  durationHours: number;
  currentOccupancyPercent: number;
  hour: number; // 0-23
  isWeekend: boolean;
  occasionMultiplier?: number;
}

export interface PricingResult {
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
  vehicleType: VehicleSlotType;
  capped: boolean;
}

// ─── Constants ──────────────────────────────────────────────────────────────────

const BASE_RATES: Record<VehicleSlotType, number> = {
  CAR: 30,
  BIKE: 10,
};

const ZONE_MULTIPLIERS: Record<Zone, number> = {
  POSH: 2.0,
  STANDARD: 1.5,
  SUBURBAN: 1.0,
};

const DEFAULT_PLATFORM_FEE_PERCENT = 20;
const DEFAULT_MAX_SURGE = 3.0;

// ─── Multiplier Calculations ────────────────────────────────────────────────────

export function getTimeMultiplier(hour: number): number {
  // Peak: 9-11 AM, 5-9 PM
  if ((hour >= 9 && hour <= 11) || (hour >= 17 && hour <= 21)) return 1.3;
  // Night: 10 PM - 6 AM
  if (hour >= 22 || hour <= 6) return 0.8;
  // Off-peak
  return 1.0;
}

export function getDemandMultiplier(occupancyPercent: number): number {
  if (occupancyPercent > 80) return 1.5;
  if (occupancyPercent > 50) return 1.2;
  return 1.0;
}

export function getZoneMultiplier(zone: Zone): number {
  return ZONE_MULTIPLIERS[zone];
}

export function getBaseRate(vehicleType: VehicleSlotType): number {
  return BASE_RATES[vehicleType];
}

// ─── Main Calculation ───────────────────────────────────────────────────────────

export function calculatePrice(
  input: PricingInput,
  options?: {
    platformFeePercent?: number;
    maxSurgeMultiplier?: number;
  }
): PricingResult {
  const platformFeePercent = options?.platformFeePercent ?? DEFAULT_PLATFORM_FEE_PERCENT;
  const maxSurge = options?.maxSurgeMultiplier ?? DEFAULT_MAX_SURGE;

  const baseRate = BASE_RATES[input.vehicleType];
  const zoneMultiplier = ZONE_MULTIPLIERS[input.zoneTier];
  const demandMultiplier = getDemandMultiplier(input.currentOccupancyPercent);
  const timeMultiplier = getTimeMultiplier(input.hour);
  const occasionMultiplier = input.occasionMultiplier || (input.isWeekend ? 1.1 : 1.0);

  let surgeMultiplier = zoneMultiplier * demandMultiplier * timeMultiplier * occasionMultiplier;
  const capped = surgeMultiplier > maxSurge;
  surgeMultiplier = Math.min(surgeMultiplier, maxSurge);

  const hourlyRate = baseRate * surgeMultiplier;
  const totalAmount = hourlyRate * input.durationHours;
  const platformFee = totalAmount * (platformFeePercent / 100);
  const providerAmount = totalAmount - platformFee;

  return {
    baseRate,
    surgeMultiplier: round(surgeMultiplier),
    hourlyRate: round(hourlyRate),
    totalAmount: round(totalAmount),
    platformFee: round(platformFee),
    providerAmount: round(providerAmount),
    breakdown: {
      zoneMultiplier,
      demandMultiplier,
      timeMultiplier,
      occasionMultiplier,
    },
    durationHours: input.durationHours,
    vehicleType: input.vehicleType,
    capped,
  };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
