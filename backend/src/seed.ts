import bcrypt from "bcrypt";
import prisma from "./config/db";

async function fixStudent() {

  const hash = await bcrypt.hash("23CSE101", 10);

  await prisma.user.update({
    where: { admissionNumber: "2300001" },
    data: {
      passwordHash: hash
    }
  });

  console.log("Student password reset");
}

fixStudent();