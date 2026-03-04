import prisma from "../../config/db";
import { comparePassword } from "../../utils/hash";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt";
import bcrypt from "bcrypt";


// ================= LOGIN =================
export const loginUser = async (
  identifier: string,
  password: string
) => {

  const cleanIdentifier = identifier.trim();

  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { admissionNumber: cleanIdentifier },
        { email: cleanIdentifier }
      ],
    },
  });

  if (!user) {
    throw new Error("User not found, ask Transport dept. to add you :)");
  }

  if (!user.isActive) {
    throw new Error("User account is disabled");
  }

  // DEBUG LOGS
  console.log("Identifier:", cleanIdentifier);
  console.log("Entered password:", password);
  console.log("Stored hash:", user.passwordHash);

  const isPasswordValid = await comparePassword(
    password,
    user.passwordHash
  );

  console.log("Password match:", isPasswordValid);

  if (!isPasswordValid) {
    throw new Error("Wrong Password Buddy!");
  }

  // Generate tokens
  const accessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    userId: user.id,
  });

  const refreshTokenHash = await bcrypt.hash(refreshToken, 10);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash: refreshTokenHash,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const { passwordHash, ...safeUser } = user;

  return {
    accessToken,
    refreshToken,
    user: safeUser,
  };
};



// ================= REFRESH =================
export const refreshAccessToken = async (token: string) => {

  if (!token) {
    throw new Error("Refresh token required");
  }

  const payload: any = verifyRefreshToken(token);

  const storedTokens = await prisma.refreshToken.findMany({
    where: {
      userId: payload.userId,
      isRevoked: false,
    },
  });

  let matchedToken = null;

  for (const dbToken of storedTokens) {
    const isMatch = await bcrypt.compare(token, dbToken.tokenHash);

    if (isMatch) {
      matchedToken = dbToken;
      break;
    }
  }

  if (!matchedToken) {
    throw new Error("Invalid refresh token");
  }

  // revoke used token
  await prisma.refreshToken.update({
    where: { id: matchedToken.id },
    data: { isRevoked: true },
  });

  // generate new tokens
  const newAccessToken = generateAccessToken({
    userId: payload.userId,
    role: payload.role,
  });

  const newRefreshToken = generateRefreshToken({
    userId: payload.userId,
  });

  const newRefreshHash = await bcrypt.hash(newRefreshToken, 10);

  await prisma.refreshToken.create({
    data: {
      userId: payload.userId,
      tokenHash: newRefreshHash,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};



// ================= LOGOUT =================
export const logoutUser = async (token: string) => {

  if (!token) {
    throw new Error("Refresh token required");
  }

  const payload: any = verifyRefreshToken(token);

  const storedTokens = await prisma.refreshToken.findMany({
    where: {
      userId: payload.userId,
      isRevoked: false,
    },
  });

  for (const dbToken of storedTokens) {

    const isMatch = await bcrypt.compare(token, dbToken.tokenHash);

    if (isMatch) {
      await prisma.refreshToken.update({
        where: { id: dbToken.id },
        data: { isRevoked: true },
      });

      break;
    }
  }

  return { message: "Logged out successfully" };
};