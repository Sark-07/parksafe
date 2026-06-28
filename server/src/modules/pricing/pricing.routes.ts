import { Router, Request, Response } from 'express';
import { sendSuccess } from '../../utils/response';
import { config } from '../../config';

const router = Router();

interface PricingInput {
  vehicleType: 'CAR' | 'BIKE';
  zoneTier: 'POSH' | 'STANDARD' | 'SUBURBAN';
  durationHours: number;
  currentOccupancyPercent: number;
  hour: number; // 0-23
  isWeekend: boolean;
  occasionMultiplier?: number;
}

// Zone multipliers
const ZONE_MULTIPLIERS = {
  POSH: 2.0,
  STANDARD: 1.5,
  SUBURBAN: 1.0,
};

// Base rates (₹/hr)
const BASE_RATES = {
  CAR: 30,
  BIKE: 10,
};

// Time multipliers based on hour
function getTimeMultiplier(hour: number): number {
  // Peak: 9-11 AM, 5-9 PM
  if ((hour >= 9 && hour <= 11) || (hour >= 17 && hour <= 21)) return 1.3;
  // Night: 10 PM - 6 AM
  if (hour >= 22 || hour <= 6) return 0.8;
  // Off-peak
  return 1.0;
}

// Demand multiplier based on occupancy
function getDemandMultiplier(occupancyPercent: number): number {
  if (occupancyPercent > 80) return 1.5;
  if (occupancyPercent > 50) return 1.2;
  return 1.0;
}

// Calculate final price
function calculatePrice(input: PricingInput) {
  const baseRate = BASE_RATES[input.vehicleType];
  const zoneMultiplier = ZONE_MULTIPLIERS[input.zoneTier];
  const demandMultiplier = getDemandMultiplier(input.currentOccupancyPercent);
  const timeMultiplier = getTimeMultiplier(input.hour);
  const occasionMultiplier = input.occasionMultiplier || (input.isWeekend ? 1.1 : 1.0);

  let surgeMultiplier = zoneMultiplier * demandMultiplier * timeMultiplier * occasionMultiplier;

  // Cap at max surge multiplier
  surgeMultiplier = Math.min(surgeMultiplier, config.platform.maxSurgeMultiplier);

  const hourlyRate = baseRate * surgeMultiplier;
  const totalAmount = hourlyRate * input.durationHours;
  const platformFee = totalAmount * (config.platform.feePercent / 100);
  const providerAmount = totalAmount - platformFee;

  return {
    baseRate,
    surgeMultiplier: Math.round(surgeMultiplier * 100) / 100,
    hourlyRate: Math.round(hourlyRate * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    platformFee: Math.round(platformFee * 100) / 100,
    providerAmount: Math.round(providerAmount * 100) / 100,
    breakdown: {
      zoneMultiplier,
      demandMultiplier,
      timeMultiplier,
      occasionMultiplier,
    },
    durationHours: input.durationHours,
    vehicleType: input.vehicleType,
    capped: surgeMultiplier >= config.platform.maxSurgeMultiplier,
  };
}

// POST /pricing/calculate — Calculate dynamic price
router.post('/calculate', async (req: Request, res: Response) => {
  const input: PricingInput = req.body;
  const result = calculatePrice(input);
  sendSuccess(res, result);
});

// GET /pricing/zones — List pricing zones
router.get('/zones', async (req: Request, res: Response) => {
  // TODO: Fetch from database
  sendSuccess(res, {
    zones: [
      { name: 'Park Street', tier: 'POSH', carBaseRate: 30, bikeBaseRate: 10 },
      { name: 'Salt Lake', tier: 'STANDARD', carBaseRate: 30, bikeBaseRate: 10 },
      { name: 'Howrah', tier: 'SUBURBAN', carBaseRate: 30, bikeBaseRate: 10 },
    ],
  });
});

export { calculatePrice };
export default router;
