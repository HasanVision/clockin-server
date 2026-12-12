import { getPrisma } from 'src/db/prisma.service';

export const checkEmailVerified = async (email: string): Promise<boolean> => {
  const prisma = await getPrisma();

  const profile = await prisma.userEmail.findFirst({
    where: {
      email,
    },
    select: {
      email: true,
      type: true,
      verifiedAt: true,
    },
  });

  if (!profile) return false;

  if (profile.email === email) {
    return !!profile.email;
  }

  return false;
};
