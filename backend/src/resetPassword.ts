import prisma from "./config/db";
import { hashPassword } from "./utils/hash";

async function reset() {
  const newHash = await hashPassword("23CSE101");

  await prisma.user.update({
    where: { admissionNumber: "2300001" },
    data: { passwordHash: newHash },
  });

  console.log("Password reset done");
  process.exit(0);
}

reset();