import type { RequestHandler, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { getPrisma } from 'src/db/prisma.service';
import { generateMagicOTBToken } from './generateTokens/generateVerificationToken';
import { checkEmailVerified } from './generateTokens/isEmailVerified';
import { generateTokens } from './utils/authTokens';

import { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';
import { sendMagicLinkEmail } from '../mail/auth/sendMagicLinkEmail';
import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util';
import { LoginResponse } from '../../zod';

const login: RequestHandler = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const locale = req.locale as Locale;

  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password required',
      code: 'MISSING_CREDENTIALS',
    });
  }

  try {
    const prisma = await getPrisma();
    // Find user email - case insensitive
    const normalizedEmail = email.toLowerCase().trim();
    const findEmail = await prisma.userEmail.findUnique({
      where: { email: normalizedEmail },
    });

    // Check if email exists
    if (!findEmail) {
      // Use bcrypt compare with fake hash to prevent timing attacks
      await bcrypt.compare(password, '$2a$10$fakehashforsecurity');
      return res.status(401).json({
        error: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS',
      });
    }

    // Check if email is verified
    if (findEmail.verifiedAt === null) {
      // Generate and send magic link for verification
      const token = await generateMagicOTBToken(findEmail.userId, normalizedEmail);
      await sendMagicLinkEmail(normalizedEmail, token.token, locale);

      return res.status(403).json({
        error: 'Email not verified. A verification link has been sent to your email.',
        code: 'EMAIL_NOT_VERIFIED',
        email: normalizedEmail,
      });
    }

    // Find user by userId from email record
    const user = await prisma.user.findUnique({
      where: {
        id: findEmail.userId, // This should always exist since foreign key constraint
      },
      select: {
        id: true,
        firstName: true,
        password: true,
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
            country: {
              select: { code: true, name: true },
            },
          },
        },
      },
    });

    // Check if user exists (should always exist if email exists, but double-check)
    if (!user) {
      await bcrypt.compare(password, '$2a$10$fakehashforsecurity');
      return res.status(401).json({
        error: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS',
      });
    }

    // Check email verification (alternative check)
    if (!(await checkEmailVerified(normalizedEmail))) {
      const token = await generateMagicOTBToken(user.id, normalizedEmail);
      await sendMagicLinkEmail(normalizedEmail, token.token, locale);
      return res.status(403).json({
        error: 'Email verification required. A new verification link has been sent.',
        code: 'EMAIL_NOT_VERIFIED',
        email: normalizedEmail,
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Invalid email or password',
        code: 'INVALID_CREDENTIALS',
      });
    }

    // Get all profiles for the user
    const profiles = await prisma.profile.findMany({
      where: { userId: user.id },
    });

    if (profiles.length === 0) {
      return res.status(404).json({
        error: 'No profiles found for user. Please contact support.',
        code: 'NO_PROFILES_FOUND',
      });
    }

    // Get or create user preference
    let userPreference = await prisma.userPreference.findUnique({
      where: { userId: user.id },
    });

    if (!userPreference) {
      userPreference = await prisma.userPreference.create({
        data: {
          userId: user.id,
          selectedProfileId: profiles[0].id, // Use first profile as default
        },
      });
    }

    // Verify selected profile exists
    let selectedProfile = await prisma.profile.findUnique({
      where: { id: userPreference.selectedProfileId },
    });

    // If selected profile doesn't exist, update to first available profile
    if (!selectedProfile) {
      userPreference = await prisma.userPreference.update({
        where: { userId: user.id },
        data: { selectedProfileId: profiles[0].id },
      });
      selectedProfile = profiles[0];
    }

    // Fetch related data in parallel
    const [profileEmployee, manager, activeProfileImage] = await Promise.all([
      prisma.employee.findUnique({
        where: { profileId: userPreference.selectedProfileId },
      }),
      prisma.branchManager.findFirst({
        where: {
          profileId: userPreference.selectedProfileId,
          managerStatus: 'ACTIVE',
        },
      }),
      prisma.profileImage.findFirst({
        where: {
          profileId: userPreference.selectedProfileId,
          isActive: true,
        },
        select: { url: true },
      }),
    ]);

    // Check if employee profile exists
    if (!profileEmployee) {
      console.warn(
        'Missing employee profile for user:',
        user.id,
        'profile:',
        userPreference.selectedProfileId,
      );
      return res.status(404).json({
        error: 'Employee profile not found. Please contact support.',
        code: 'EMPLOYEE_PROFILE_NOT_FOUND',
      });
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user.id, userPreference.selectedProfileId);

    // Set HTTP-only cookies
    res.cookie('auth_token', accessToken, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Set session data if using sessions
    if (req.session) {
      req.session.userId = user.id;
      req.session.selectedProfileId = userPreference.selectedProfileId;
    }

    const primaryBusiness = user.business[0];

    const onboardingState = await OnboardingStateUtil.trackProfileLogin(
      userPreference.selectedProfileId,
    );
    // Construct response
    const responseData: LoginResponse = {
      token: {
        userId: user.id,
        selectedProfileId: userPreference.selectedProfileId,
      },
      refreshToken: refreshToken,
      data: {
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          accountType: user.accountType,
          isBusiness: user.isBusiness,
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
          id: profileEmployee.id,
        },
      },
    };

    return res.status(200).json(responseData);
  } catch (error: any) {
    console.error('Login error:', error);

    // Handle specific Prisma errors
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'User not found',
        code: 'USER_NOT_FOUND',
      });
    }

    return res.status(500).json({
      error: 'Internal server error',
      code: 'SERVER_ERROR',
      message: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
    });
  }
};

export default login;
