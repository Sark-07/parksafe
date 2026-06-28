import { PrismaClient, ZoneTier } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding ParkSafe database...\n');

  // ─── Create Pricing Zones for Kolkata ────────────────────────────────────────

  console.log('📍 Creating pricing zones...');

  const zones = await Promise.all([
    prisma.pricingZone.upsert({
      where: { id: '00000000-0000-0000-0000-000000000001' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000001',
        name: 'Park Street',
        tier: 'POSH',
        carBaseRate: 60,
        bikeBaseRate: 20,
        peakHours: {
          ranges: [
            { start: '09:00', end: '11:00', multiplier: 1.3 },
            { start: '17:00', end: '21:00', multiplier: 1.3 },
          ],
          nightDiscount: { start: '22:00', end: '06:00', multiplier: 0.8 },
        },
        occasionSurcharges: {
          durgaPuja: 2.0,
          newYear: 1.8,
          weekend: 1.1,
        },
      },
    }),
    prisma.pricingZone.upsert({
      where: { id: '00000000-0000-0000-0000-000000000002' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000002',
        name: 'Salt Lake Sector V',
        tier: 'STANDARD',
        carBaseRate: 40,
        bikeBaseRate: 15,
        peakHours: {
          ranges: [
            { start: '09:00', end: '11:00', multiplier: 1.3 },
            { start: '17:00', end: '20:00', multiplier: 1.2 },
          ],
          nightDiscount: { start: '22:00', end: '06:00', multiplier: 0.8 },
        },
        occasionSurcharges: {
          durgaPuja: 1.5,
          weekend: 1.1,
        },
      },
    }),
    prisma.pricingZone.upsert({
      where: { id: '00000000-0000-0000-0000-000000000003' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000003',
        name: 'New Town / Rajarhat',
        tier: 'STANDARD',
        carBaseRate: 35,
        bikeBaseRate: 12,
        peakHours: {
          ranges: [
            { start: '09:00', end: '11:00', multiplier: 1.2 },
            { start: '17:00', end: '20:00', multiplier: 1.2 },
          ],
        },
        occasionSurcharges: {
          durgaPuja: 1.5,
          weekend: 1.1,
        },
      },
    }),
    prisma.pricingZone.upsert({
      where: { id: '00000000-0000-0000-0000-000000000004' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000004',
        name: 'Esplanade / BBD Bagh',
        tier: 'POSH',
        carBaseRate: 50,
        bikeBaseRate: 18,
        peakHours: {
          ranges: [
            { start: '10:00', end: '12:00', multiplier: 1.3 },
            { start: '16:00', end: '20:00', multiplier: 1.4 },
          ],
        },
        occasionSurcharges: {
          durgaPuja: 2.0,
          matchDay: 1.8,
          weekend: 1.1,
        },
      },
    }),
    prisma.pricingZone.upsert({
      where: { id: '00000000-0000-0000-0000-000000000005' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000005',
        name: 'Howrah',
        tier: 'SUBURBAN',
        carBaseRate: 25,
        bikeBaseRate: 8,
        peakHours: {
          ranges: [
            { start: '08:00', end: '10:00', multiplier: 1.2 },
            { start: '17:00', end: '19:00', multiplier: 1.2 },
          ],
        },
        occasionSurcharges: {
          durgaPuja: 1.3,
        },
      },
    }),
    prisma.pricingZone.upsert({
      where: { id: '00000000-0000-0000-0000-000000000006' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000006',
        name: 'Gariahat / South Kolkata',
        tier: 'STANDARD',
        carBaseRate: 45,
        bikeBaseRate: 15,
        peakHours: {
          ranges: [
            { start: '10:00', end: '13:00', multiplier: 1.3 },
            { start: '17:00', end: '21:00', multiplier: 1.3 },
          ],
        },
        occasionSurcharges: {
          durgaPuja: 1.8,
          weekend: 1.2,
        },
      },
    }),
  ]);

  console.log(`  ✅ Created ${zones.length} pricing zones\n`);

  // ─── Create Demo Provider ────────────────────────────────────────────────────

  console.log('👤 Creating demo users...');

  const provider = await prisma.user.upsert({
    where: { phone: '+919876543210' },
    update: {},
    create: {
      phone: '+919876543210',
      name: 'Demo Provider',
      email: 'provider@parksafe.in',
      role: 'PROVIDER',
      isVerified: true,
    },
  });

  const client = await prisma.user.upsert({
    where: { phone: '+919876543211' },
    update: {},
    create: {
      phone: '+919876543211',
      name: 'Demo Client',
      email: 'client@parksafe.in',
      role: 'CLIENT',
      isVerified: true,
    },
  });

  const admin = await prisma.user.upsert({
    where: { phone: '+919876543212' },
    update: {},
    create: {
      phone: '+919876543212',
      name: 'ParkSafe Admin',
      email: 'admin@parksafe.in',
      role: 'ADMIN',
      isVerified: true,
    },
  });

  console.log(`  ✅ Provider: ${provider.name} (${provider.phone})`);
  console.log(`  ✅ Client: ${client.name} (${client.phone})`);
  console.log(`  ✅ Admin: ${admin.name} (${admin.phone})\n`);

  // ─── Create Demo Vehicle ─────────────────────────────────────────────────────

  console.log('🚗 Creating demo vehicles...');

  const car = await prisma.vehicle.upsert({
    where: { registrationNumber: 'WB-06-AB-1234' },
    update: {},
    create: {
      userId: client.id,
      type: 'FOUR_WHEELER',
      registrationNumber: 'WB-06-AB-1234',
      make: 'Maruti Suzuki',
      model: 'Swift',
      color: 'White',
    },
  });

  const bike = await prisma.vehicle.upsert({
    where: { registrationNumber: 'WB-06-CD-5678' },
    update: {},
    create: {
      userId: client.id,
      type: 'TWO_WHEELER',
      registrationNumber: 'WB-06-CD-5678',
      make: 'Honda',
      model: 'Activa 6G',
      color: 'Grey',
    },
  });

  console.log(`  ✅ Car: ${car.make} ${car.model} (${car.registrationNumber})`);
  console.log(`  ✅ Bike: ${bike.make} ${bike.model} (${bike.registrationNumber})\n`);

  // ─── Create Demo Parking Plots ────────────────────────────────────────────────

  console.log('🅿️ Creating demo parking plots...');

  const plots = await Promise.all([
    prisma.parkingPlot.upsert({
      where: { id: '00000000-0000-0000-0001-000000000001' },
      update: {},
      create: {
        id: '00000000-0000-0000-0001-000000000001',
        providerId: provider.id,
        name: 'Park Street Central Parking',
        address: '22, Park Street, Kolkata, WB 700016',
        city: 'Kolkata',
        zone: 'POSH',
        latitude: 22.5514,
        longitude: 88.3514,
        totalCarSlots: 20,
        totalBikeSlots: 30,
        basePriceCar: 60,
        basePriceBike: 20,
        operatingHours: {
          monday: { open: '06:00', close: '23:00' },
          tuesday: { open: '06:00', close: '23:00' },
          wednesday: { open: '06:00', close: '23:00' },
          thursday: { open: '06:00', close: '23:00' },
          friday: { open: '06:00', close: '23:59' },
          saturday: { open: '06:00', close: '23:59' },
          sunday: { open: '08:00', close: '22:00' },
        },
        amenities: {
          cctv: true,
          covered: true,
          security: true,
          evCharging: false,
          wheelchairAccessible: true,
          valetParking: false,
        },
        status: 'APPROVED',
        rating: 4.5,
        reviewCount: 42,
      },
    }),
    prisma.parkingPlot.upsert({
      where: { id: '00000000-0000-0000-0001-000000000002' },
      update: {},
      create: {
        id: '00000000-0000-0000-0001-000000000002',
        providerId: provider.id,
        name: 'Salt Lake IT Hub Parking',
        address: 'Block EP, Sector V, Salt Lake, Kolkata, WB 700091',
        city: 'Kolkata',
        zone: 'STANDARD',
        latitude: 22.5726,
        longitude: 88.4312,
        totalCarSlots: 40,
        totalBikeSlots: 60,
        basePriceCar: 40,
        basePriceBike: 15,
        operatingHours: {
          monday: { open: '07:00', close: '22:00' },
          tuesday: { open: '07:00', close: '22:00' },
          wednesday: { open: '07:00', close: '22:00' },
          thursday: { open: '07:00', close: '22:00' },
          friday: { open: '07:00', close: '22:00' },
          saturday: { open: '08:00', close: '20:00' },
          sunday: { open: '09:00', close: '18:00' },
        },
        amenities: {
          cctv: true,
          covered: false,
          security: true,
          evCharging: true,
          wheelchairAccessible: false,
          valetParking: false,
        },
        status: 'APPROVED',
        rating: 4.2,
        reviewCount: 28,
      },
    }),
    prisma.parkingPlot.upsert({
      where: { id: '00000000-0000-0000-0001-000000000003' },
      update: {},
      create: {
        id: '00000000-0000-0000-0001-000000000003',
        providerId: provider.id,
        name: 'New Town Business Park Parking',
        address: 'Action Area II, New Town, Kolkata, WB 700161',
        city: 'Kolkata',
        zone: 'STANDARD',
        latitude: 22.5922,
        longitude: 88.4845,
        totalCarSlots: 50,
        totalBikeSlots: 40,
        basePriceCar: 35,
        basePriceBike: 12,
        operatingHours: {
          monday: { open: '08:00', close: '21:00' },
          tuesday: { open: '08:00', close: '21:00' },
          wednesday: { open: '08:00', close: '21:00' },
          thursday: { open: '08:00', close: '21:00' },
          friday: { open: '08:00', close: '21:00' },
          saturday: { open: '09:00', close: '18:00' },
          sunday: { open: '10:00', close: '16:00' },
        },
        amenities: {
          cctv: true,
          covered: true,
          security: true,
          evCharging: true,
          wheelchairAccessible: true,
          valetParking: true,
        },
        status: 'APPROVED',
        rating: 4.7,
        reviewCount: 15,
      },
    }),
  ]);

  console.log(`  ✅ Created ${plots.length} parking plots\n`);

  // ─── Create Parking Slots for first plot ──────────────────────────────────────

  console.log('🔲 Creating parking slots for Park Street Central...');

  const slotData = [];

  // Car slots: A1-A10, B1-B10
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 10; col++) {
      const label = `${String.fromCharCode(65 + row)}${col + 1}`;
      slotData.push({
        plotId: plots[0].id,
        slotLabel: label,
        type: 'CAR' as const,
        rowIndex: row,
        colIndex: col,
        status: Math.random() > 0.7 ? 'OCCUPIED' as const : 'AVAILABLE' as const,
      });
    }
  }

  // Bike slots: C1-C15, D1-D15
  for (let row = 2; row < 4; row++) {
    for (let col = 0; col < 15; col++) {
      const label = `${String.fromCharCode(65 + row)}${col + 1}`;
      slotData.push({
        plotId: plots[0].id,
        slotLabel: label,
        type: 'BIKE' as const,
        rowIndex: row,
        colIndex: col,
        status: Math.random() > 0.6 ? 'OCCUPIED' as const : 'AVAILABLE' as const,
      });
    }
  }

  // Delete existing slots for this plot (for re-seeding)
  await prisma.parkingSlot.deleteMany({
    where: { plotId: plots[0].id },
  });

  await prisma.parkingSlot.createMany({ data: slotData });

  console.log(`  ✅ Created ${slotData.length} slots (20 car + 30 bike)\n`);

  // ─── Done ─────────────────────────────────────────────────────────────────────

  console.log('✨ Seed complete!');
  console.log('\nDemo credentials:');
  console.log(`  Provider: ${provider.phone}`);
  console.log(`  Client:   ${client.phone}`);
  console.log(`  Admin:    ${admin.phone}`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
