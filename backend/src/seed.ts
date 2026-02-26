import prisma from "./config/db";
import { hashPassword } from "./utils/hash";

async function main() {
  const hashedPassword = await hashPassword("23CSE001");

  const user = await prisma.user.create({
    data: {
      name: "Test Student",
      email: "student@test.com",
      phone: "9999999999",
      admissionNumber: "2300001",
      passwordHash: hashedPassword,
      role: "student",
    },
  });

  console.log("User created:", user);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());