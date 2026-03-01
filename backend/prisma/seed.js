const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  const owner = await prisma.user.upsert({
    where: { email: 'owner@hostelhero.pk' },
    update: {},
    create: {
      email: 'owner@hostelhero.pk',
      passwordHash,
      role: 'OWNER',
      fullName: 'Hostel Owner Demo',
      phone: '+923001234567',
    },
  });

  const student = await prisma.user.upsert({
    where: { email: 'student@hostelhero.pk' },
    update: {},
    create: {
      email: 'student@hostelhero.pk',
      passwordHash,
      role: 'STUDENT',
      fullName: 'Student Demo',
      phone: '+923009876543',
    },
  });

  const cook = await prisma.user.upsert({
    where: { email: 'cook@hostelhero.pk' },
    update: {},
    create: {
      email: 'cook@hostelhero.pk',
      passwordHash,
      role: 'COOK',
      fullName: 'Maa ka Khana Cook',
      phone: '+923005551234',
    },
  });

  const existingHostel = await prisma.hostel.findFirst({
    where: { ownerId: owner.id, name: 'Green Valley Hostel' },
  });
  const hostel = existingHostel || await prisma.hostel.create({
    data: {
      ownerId: owner.id,
      name: 'Green Valley Hostel',
      address: 'H-13, Street 5, Islamabad',
      city: 'Islamabad',
      area: 'H-13',
      latitude: 33.6844,
      longitude: 73.0479,
      safetyScore: 'SAFE',
      isVerified: true,
      description: 'Clean, safe hostel near universities. CCTV and security guard.',
      contactWhatsApp: '+923001234567',
    },
  });

  if (!existingHostel) {
  await prisma.hostelSafety.create({
    data: {
      hostelId: hostel.id,
      cctv: true,
      biometric: true,
      femaleOnlyFloors: true,
      securityGuard: true,
      emergencyContact: true,
    },
  });

  const roomCount = await prisma.room.count({ where: { hostelId: hostel.id } });
  if (roomCount === 0) {
  await prisma.room.createMany({
    data: [
      { hostelId: hostel.id, roomType: 'SHARED', capacity: 2, pricePerMonth: 8000, isAvailable: true },
      { hostelId: hostel.id, roomType: 'PRIVATE', capacity: 1, pricePerMonth: 15000, isAvailable: true },
      { hostelId: hostel.id, roomType: 'EXECUTIVE', capacity: 1, pricePerMonth: 25000, isAvailable: true },
    ],
    skipDuplicates: true,
  });
  }

  const existingCookProvider = await prisma.foodProvider.findUnique({
    where: { userId: cook.id },
  });
  if (!existingCookProvider) {
  await prisma.foodProvider.create({
    data: {
      userId: cook.id,
      name: 'Maa k Hath ka Khana',
      address: 'H-13, Near Green Valley Hostel',
      city: 'Islamabad',
      area: 'H-13',
      hygieneScore: 4.5,
      rating: 4.8,
      deliveryTiming: '12:00 PM - 2:00 PM, 7:00 PM - 9:00 PM',
      description: 'Fresh home-cooked food. Monthly tiffin available.',
    },
  });
  }

  console.log('Seed completed: owner, student, cook, hostel, rooms, food provider');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
