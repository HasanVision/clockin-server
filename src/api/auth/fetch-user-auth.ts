import type { RequestHandler } from 'express';
import { getPrisma } from 'src/db/prisma.service';

import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util';
import { VerifyAuthResponse } from '../../zod';

const verifyAuth: RequestHandler = async (req, res) => {
  try {
    const userId = req.userId;

    const timezone = req.timezone;
    const usrCountry = req.country;
    const localeUser = req.signedCookies;
    const acceptLanguage = req.geo?.acceptLanguage;
    const cookie = req.cookies;
    const countryRegion = req.geo?.countryRegion;

    const locale = req.locale;

    const prisma = await getPrisma();

    const anonymousSessionId =
      (req.headers['x-anonymous-id'] as string) ||
      req.body?.anonymousId ||
      req.cookies?.['visitor_session_id'];

    const user = await prisma.user.findUnique({
      where: { id: userId, status: 'ACTIVE' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        status: true,
        isBusiness: true,
        accountType: true,
        business: {
          take: 1,
          select: {
            isSelfEmployed: true,
            id: true,
            isCompleted: true,
            businessName: true,
            businessDescription: true,
            registrationNo: true,
            dateOfRegistration: true,
            currencyLockedAt: true,
            businessLogo: {
              where: { isActive: true },
              take: 1,
              select: { url: true },
            },
            currency: true,
            country: { select: { code: true, name: true } },
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (anonymousSessionId) {
      try {
        // Check if consent record exists for this anonymous session
        const existingConsent = await prisma.visitorConsent.findUnique({
          where: { visitorSessionId: anonymousSessionId },
        });

        if (existingConsent) {
          // Update the existing record with user ID
          await prisma.visitorConsent.update({
            where: { visitorSessionId: anonymousSessionId },
            data: {
              userId: user.id,
              updatedAt: new Date(),
            },
          });
        }
      } catch (consentError) {
        console.error('[verifyAuth] Failed to link anonymous session to user:', consentError);
        // Don't fail the auth request if consent linking fails
      }
    }
    // ✅ Get user profiles first to handle missing preference
    const userProfiles = await prisma.profile.findMany({
      where: { userId: user.id },
    });

    if (userProfiles.length === 0) {
      return res.status(404).json({ message: 'No profiles found for user' });
    }

    // ✅ Handle user preference - create if missing
    let userPreference = await prisma.userPreference.findUnique({
      where: { userId: user.id },
    });

    if (!userPreference) {
      userPreference = await prisma.userPreference.create({
        data: {
          userId: user.id,
          selectedProfileId: userProfiles[0].id, // Use first profile as default
        },
      });
    }

    // ✅ Verify selected profile exists, fallback if not
    const selectedProfileExists = userProfiles.some(
      (profile) => profile.id === userPreference.selectedProfileId,
    );
    if (!selectedProfileExists) {
      await prisma.userPreference.update({
        where: { userId: user.id },
        data: { selectedProfileId: userProfiles[0].id },
      });
      userPreference.selectedProfileId = userProfiles[0].id;
    }

    const [manager] = await Promise.all([
      prisma.branchManager.findFirst({
        where: {
          profileId: userPreference.selectedProfileId,
          managerStatus: 'ACTIVE',
        },
      }),
    ]);

    const [selectedProfile, profileEmployee, activeProfileImage] = await Promise.all([
      prisma.profile.findUnique({
        where: { id: userPreference.selectedProfileId },
      }),
      prisma.employee.findUnique({
        where: { profileId: userPreference.selectedProfileId },
      }),
      prisma.profileImage.findFirst({
        where: {
          profileId: userPreference.selectedProfileId,
          isActive: true,
        },
        select: { url: true },
      }),
    ]);

    if (!selectedProfile || !profileEmployee) {
      return res.status(404).json({
        message: 'Selected profile or employee record not found',
        details: {
          selectedProfile: !!selectedProfile,
          profileEmployee: !!profileEmployee,
        },
      });
    }

    const onboardingState = await OnboardingStateUtil.trackProfileLogin(
      userPreference.selectedProfileId,
    );

    if (timezone && timezone !== 'UTC') {
      // Get timezone ID from name
      const timezoneRecord = await prisma.timezone.findUnique({
        where: { name: timezone },
        select: { id: true },
      });

      if (timezoneRecord && selectedProfile.timezoneId !== timezoneRecord.id) {
        // Fire and forget - don't await to avoid blocking response
        prisma.profile
          .update({
            where: { id: selectedProfile.id },
            data: {
              timezoneId: timezoneRecord.id,
              updatedAt: new Date(),
            },
          })
          .catch((error) => {
            console.error('[verifyAuth] Failed to update profile timezone silently:', error);
          });
      }

      let localeUpdated = false;
      if (locale && selectedProfile.locale !== locale) {
        try {
          await prisma.profile.update({
            where: { id: selectedProfile.id },
            data: {
              locale: locale,
              updatedAt: new Date(),
            },
          });
          localeUpdated = true;
        } catch (error) {
          console.error('[verifyAuth] Failed to update locale:', error);
        }
      }
    }

    const primaryBusiness = user.business[0];
    const responseData: VerifyAuthResponse = {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        isBusiness: user.isBusiness,
        accountType: user.accountType,
        status: user.status,
      },
      onboardingState: {
        id: onboardingState.id,
        profileId: onboardingState.profileId,

        setupBannerDismissedAt: onboardingState.setupBannerDismissedAt?.toISOString() ?? null,
      },
      business: primaryBusiness
        ? {
            id: primaryBusiness.id,
            isCompleted: primaryBusiness.isCompleted,
            logoUrl: primaryBusiness.businessLogo[0]?.url,
            businessName: primaryBusiness.businessName,
            businessDescription: primaryBusiness.businessDescription,
            registrationNo: primaryBusiness.registrationNo,
            dateOfRegistration: primaryBusiness.dateOfRegistration,
            currency: primaryBusiness.currency,
            country: primaryBusiness.country,
            currencyLockedAt: primaryBusiness.currencyLockedAt,
          }
        : null,
      manager: manager
        ? {
            id: manager.id,
            isOwner: manager.isOwner,

            isSelfEmployed: manager.isSelfEmployed,
          }
        : null,
      profile: {
        ...selectedProfile,
        profileImage: activeProfileImage?.url,
      },
      employee: {
        id: profileEmployee?.id,
      },
    };

    return res.status(200).json(responseData);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      code: 'INTERNAL_ERROR_AUTH',
    });
  }
};

export default verifyAuth;
