import prisma from "./config/db";
import bcrypt from "bcrypt";

async function main() {
  const hashedAdminPass = await bcrypt.hash("adminpass", 10);
  const hashedDriverPass = await bcrypt.hash("driverpass", 10);

  await prisma.user.upsert({
    where: { admissionNumber: "admin001" },
    update: {
      role: "admin",
    },
    create: {
      name: "Admin User",
      email: "admin@test.com",
      phone: "9000000001",
      admissionNumber: "admin001",
      passwordHash: hashedAdminPass,
      role: "admin",
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { admissionNumber: "driver001" },
    update: {
      role: "driver",
    },
    create: {
      name: "Driver User",
      email: "driver@test.com",
      phone: "9000000002",
      admissionNumber: "driver001",
      passwordHash: hashedDriverPass,
      role: "driver",
      isActive: true,
    },
  });

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });