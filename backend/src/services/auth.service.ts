import { prisma } from "../lib/prisma";
import type { LoginInput, RegisterInput } from "../schemas/auth.schema";
import { AppError } from "../utils/AppError";
import { signAuthToken } from "../utils/jwt";
import { serializedWallet } from "../utils/serialize";

const formatPublicUser = (user: {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}) => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
  };
};

export const registerUser = async (input: RegisterInput) => {
  const passwordHash = await Bun.password.hash(input.password);
  try {
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        hashedPassword: passwordHash,
        wallet: { create: {} },
      },
      include: { wallet: true },
    });
    const token = signAuthToken(user.id);

    return {
      user: formatPublicUser(user),
      wallet: serializedWallet(user.wallet!),
      token,
    };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new AppError(
        409,
        "EMAIL_TAKEN",
        "An account with this email already exist",
      );
    }
    throw error;
  }
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    include: { wallet: true },
  });
  if (!user || !user.wallet) {
    throw new AppError(
      401,
      "INVALID CREADENTIALS",
      "Invalid emmail or password",
    );
  }
  const isPasswordValid = await Bun.password.verify(
    input.password,
    user.hashedPassword,
  );
  if (!isPasswordValid) {
    throw new AppError(
      401,
      "INVALID CREADENTIALS",
      "Invalid email or password",
    );
  }
  const token = signAuthToken(user.id);
  return {
    user: formatPublicUser(user),
    wallet: serializedWallet(user.wallet),
    token,
  };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    include: { wallet: true },
  });
  if (!user || !user.wallet) {
    throw new AppError(401, "UNAUTHORIZED", "User account no longer exists");
  }
  return {
    user: formatPublicUser(user),
    wallet: serializedWallet(user.wallet),
  };
};
