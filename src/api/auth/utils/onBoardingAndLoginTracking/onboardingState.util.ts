// utils/onboardingState.util.ts
import { getPrisma } from 'src/db/prisma.service';

export class OnboardingStateUtil {
  static async trackProfileLogin(profileId: string) {
    const prisma = await getPrisma();

    return prisma.onboardingState.upsert({
      where: { profileId },
      update: {
        loginCount: {
          increment: 1,
        },
        lastSeenAt: new Date(),
      },
      create: {
        profileId,
        loginCount: 1,
      },
    });
  }
}
