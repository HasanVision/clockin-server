import type { RequestHandler, Request, Response } from 'express';

import { generateTokens } from './utils/authTokens';

import { createDefaultWeekend } from '../private/branch/Manager/weekend/createDefaultWeekend';

import { createPaySchedulesForBranch } from '../private/employees/utils/createPaySchedulesForBranch';
import { createDefaultEmploymentType } from './defaultEmploymentType';
import { createDefaultShiftTemplate } from './defaultShift';
import { assignDefaultShiftToEmployee } from './assignDefaultShiftToEmployee';
import { createDefaultEmployeePayData } from './createDefaultEmployeePayData';
import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util';
import type { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';
import { db } from '../../prisma/db';
import type { LoginResponse } from 'src/zod';

export const ERROR_CODES = {
  TOKEN_REQUIRED: 'TOKEN_REQUIRED',
  TOKEN_NOT_FOUND: 'TOKEN_NOT_FOUND',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  PROFILE_NOT_FOUND: 'PROFILE_NOT_FOUND',
  PREFERENCE_NOT_FOUND: 'PREFERENCE_NOT_FOUND',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  SERVER_ERROR: 'SERVER_ERROR',
  DEFAULT_SETUP_FAILED: 'DEFAULT_SETUP_FAILED',
} as const;

const validateOTP: RequestHandler = async (req: Request, res: Response): Promise<void> => {
  const { token } = req.body;
  const timezone = req.timezone;


  const countryCode = req.country;
  const locale = req.locale as Locale;

  if (!token) {
    console.error('Validation failed: Token is missing');
    res.status(400).json({ success: false, message: 'Token is required.' });
    return;
  }

  try {
  const otpRecord = await db.orm.public.BusToken
  .where({ token })
  .first();

    if (!otpRecord) {
      console.warn('OTP not found or already used:', token);
      res.status(400).json({
        success: false,
        message: 'OTP not found or already used.',
        code: ERROR_CODES.TOKEN_REQUIRED,
      });
      return;
    }

    if (otpRecord.expiresAt < new Date()) {
      console.warn('OTP has expired:', otpRecord.expiresAt);
      res.status(400).json({
        success: false,
        message: 'OTP has expired.',
        code: ERROR_CODES.TOKEN_NOT_FOUND,
      });
      return;
    }

   const verifyingEmail = await db.orm.public.UserEmail
  .where({ email: otpRecord.email })
  .select('userId')
  .update({ verifiedAt: new Date() });

  
const user = await db.orm.public.User
  .whereUnique({ id: verifyingEmail!.userId })
  .select(
    'id',
    'firstName',
    'password',
    'lastName',
    'status',
    'accountType',
    'isBusiness',
  )
  .include('businesses', (b) =>
    b
      .limit(1)
      .select(
        'id',
        'isActive',
        'isCompleted',
        'businessName',
        'isSelfEmployed',
        'businessDescription',
        'registrationNo',
        'dateOfRegistration',
        'currencyLockedAt',
      )
      .include('branches', (br) => br.select('id'))
      .include('businessLogos', (logo) =>
        logo.where({ isActive: true }).limit(1).select('url'),
      )
    
      .include('country', (c) => c.select('code', 'name')),
  )
  .first();

    if (!user) {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
        code: ERROR_CODES.USER_NOT_FOUND,
      });
      return;
    }
// assuming otpRecord is in scope
await db.orm.public.BusToken
  .where({ id: otpRecord.id })
  .delete();

  const profile = await db.orm.public.Profile
  .where({ userId: user.id })
  .select('id')
  .first();
  
    if (!profile) {
      res.status(404).json({
        success: false,
        message: 'Profile not found',
        code: ERROR_CODES.PROFILE_NOT_FOUND,
      });
      return;
    }

const [userPreference, profileEmployee, manager] = await Promise.all([
  db.orm.public.UserPreference
    .where({ userId: user.id })
    .first(),
  db.orm.public.Employee
    .where({ profileId: profile.id })
    .first(),
  db.orm.public.BranchManager
    .where({ profileId: profile.id, managerStatus: 'ACTIVE' })
    .first(),
]);

    if (!userPreference || !profileEmployee) {
      res.status(403).json({
        success: false,
        message: 'User preference not found',
        code: ERROR_CODES.PREFERENCE_NOT_FOUND,
      });
      return;
    }

    try {
      const branchId = user.businesses?.[0]?.branches?.[0]?.id;

      if (!branchId) {
        console.error('No branch ID found');
      } else {
        await createPaySchedulesForBranch(branchId);
        await createDefaultWeekend(branchId);
        await createDefaultEmploymentType(profileEmployee.id, locale, manager?.id);
        await createDefaultShiftTemplate(branchId, timezone, locale);

        await assignDefaultShiftToEmployee(profileEmployee.id, branchId);
        await createDefaultEmployeePayData(profileEmployee.id, branchId, countryCode, timezone);
      }
    } catch (error) {
      console.error('Error in default creation functions:', error);
    }

    if (!verifyingEmail) {
  throw new Error(`No user email found for ${otpRecord.email}`);
}
    const { accessToken, refreshToken } = generateTokens(
      verifyingEmail.userId,
      userPreference?.selectedProfileId,
    );

    res.cookie('auth_token', accessToken, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      // path: '/api/auth/refresh', // Only sent to refresh endpoint
    });

    if (req.session) {
      req.session.userId = verifyingEmail.userId;
      req.session.selectedProfileId = userPreference?.selectedProfileId;
    }
    const primaryBusiness = user.businesses[0];

    const selectedProfile = await db.orm.public.Profile
  .whereUnique({ id: userPreference.selectedProfileId })
  .first();


    if (!selectedProfile) {
      res.status(404).json({ message: 'Selected profile not found' });
      return;
    }

    const onboardingState = await OnboardingStateUtil.trackProfileLogin(
      userPreference.selectedProfileId,
    );

        if (!onboardingState) {
  throw new Error('Failed to track profile login');
}

    const responseData: LoginResponse = {
      token: {
        userId: user.id,
        selectedProfileId: userPreference?.selectedProfileId,
      },

      refreshToken: refreshToken,
      data: {
        user: {
          id: user.id,
          firstName: user.firstName,
          isBusiness: user.isBusiness,
          lastName: user.lastName,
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
              logoUrl: primaryBusiness.businessLogos[0]?.url,
              businessName: primaryBusiness.businessName,
              businessDescription: primaryBusiness.businessDescription,
              registrationNo: primaryBusiness.registrationNo,
              dateOfRegistration: primaryBusiness.dateOfRegistration,
            //   currency: primaryBusiness.currency,
            //   country: primaryBusiness.country,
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
        profile: selectedProfile,
        employee: {
          id: profileEmployee?.id,
        },
      },
    };
    res.status(200).json(responseData);
    return;
  } catch (error) {
    console.error('Error verifying OTP:', error);
    res.status(500).json({
      success: false,
      message: 'An unexpected error occurred. Please try again later.',
    });
  }
};

export default validateOTP;
