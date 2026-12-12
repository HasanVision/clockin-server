#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/0459c11defb430254f37e7851092e4b014f7868d5f35bd4f9b53ec07be25389d/contract';
import endContract from '../../snapshots/0459c11defb430254f37e7851092e4b014f7868d5f35bd4f9b53ec07be25389d/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'ActualBreak',
        columns: [
          col('actualShiftId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('breakName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('breakNote', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('breakTemplateId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endBreakTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('progressStatus', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('scheduledEndBreak', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('scheduledStartBreak', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('startBreakTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ActualBreak_progressStatus_check_2e8a368a',
            sql`"progressStatus" IN ('in_progress', 'completed', 'has_report')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ActualShift',
        columns: [
          col('ISOWeekNumber', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('actualShiftTimezone', 'text', {
            notNull: true,
            default: lit('UTC'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('branchHolidayId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endedByProfileId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('entryMethod', 'text', {
            notNull: true,
            default: lit('APP'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isDeleted', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isTemplateBased', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('nameOther', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('overTimeRuleId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('payDataId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('payDateId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('scheduleType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('scheduledEndShift', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('scheduledStartShift', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('shiftNote', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('shiftTemplateDayId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('shiftType', 'text', {
            notNull: true,
            default: lit('regular'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('startTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ActualShift_entryMethod_check_3e82bf77',
            sql`"entryMethod" IN ('APP', 'MANUAL')`,
          ),
          checkExpression(
            'ActualShift_scheduleType_check_885dcde3',
            sql`"scheduleType" IN ('ON_SITE', 'HYBRID', 'REMOTE', 'UNKNOWN')`,
          ),
          checkExpression(
            'ActualShift_shiftType_check_b4ee7907',
            sql`"shiftType" IN ('regular', 'overtime', 'emergency')`,
          ),
          checkExpression(
            'ActualShift_status_check_1b903acf',
            sql`"status" IN ('in_progress', 'completed', 'has_report')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ActualShiftLocation',
        columns: [
          col('accuracy', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('actionType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('actualShiftId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deviceType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lat', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('lon', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('timestamp', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ActualShiftLocation_actionType_check_97902e60',
            sql`"actionType" IN ('BREAK_START', 'BREAK_END', 'CLOCK_IN', 'CLOCK_OUT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ActualShiftManagerAction',
        columns: [
          col('actionType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('actualShiftId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('managerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('newEndTime', 'timestamptz(6)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('previousEndTime', 'timestamptz(6)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ActualShiftManagerAction_actionType_check_aed34324',
            sql`"actionType" IN ('END_SHIFT', 'EDIT_SHIFT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'AuditLog',
        columns: [
          col('action', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('businessId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('changes', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('deviceId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ipAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('location', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('metadata', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('profileId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('requestId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('riskScore', 'int4', { default: lit(0), codecRef: { codecId: 'pg/int4@1' } }),
          col('source', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('targetId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('targetType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'BillingAddress',
        columns: [
          col('addressLine1', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('addressLine2', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('city', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('companyName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('countryCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('invoiceFormat', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('paymentTerms', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('postalCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('state', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('taxId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BillingAddress_countryCode_check_1d55318e',
            sql`"countryCode" IN ('US', 'CA', 'MX', 'GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'CH', 'SE', 'NO', 'DK', 'FI', 'PT', 'IE', 'AT', 'PL', 'CZ', 'HU', 'RO', 'BG', 'HR', 'RS', 'IS', 'GR', 'LU', 'MT', 'CY', 'EE', 'LV', 'LT', 'SK', 'SI', 'JP', 'CN', 'IN', 'KR', 'SG', 'HK', 'TW', 'TH', 'MY', 'ID', 'PH', 'VN', 'PK', 'BD', 'LK', 'MM', 'KZ', 'UZ', 'NP', 'KH', 'LA', 'AF', 'IQ', 'IR', 'YE', 'SY', 'JO', 'AE', 'SA', 'IL', 'QA', 'KW', 'BH', 'OM', 'TR', 'LB', 'PS', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'VE', 'PY', 'BO', 'EC', 'GY', 'SR', 'ZA', 'NG', 'EG', 'KE', 'TZ', 'UG', 'GH', 'ET', 'MA', 'AO', 'MZ', 'ZM', 'MW', 'BW', 'NA', 'MU', 'SC', 'MG', 'LS', 'SZ', 'BI', 'RW', 'DJ', 'GN', 'CM', 'CI', 'SN', 'ML', 'BF', 'NE', 'TD', 'CF', 'CG', 'GA', 'GQ', 'BJ', 'TG', 'ZW', 'LY', 'TN', 'DZ', 'SD', 'SS', 'ER', 'AU', 'NZ', 'FJ', 'PG', 'SB', 'WS', 'TO', 'VU', 'NC', 'PF', 'FM', 'MH', 'PW', 'KI', 'GT', 'CR', 'PA', 'HN', 'SV', 'NI', 'BZ', 'DO', 'CU', 'JM', 'HT', 'BB', 'TT', 'BS', 'BM', 'UA', 'RU', 'BY', 'MD', 'GE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BiometricLog',
        columns: [
          col('actualShiftId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('confidenceScore', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deviceId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('employeeBiometricId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ipAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('result', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BiometricLog_result_check_3d989ca8',
            sql`"result" IN ('SUCCESS', 'FAILED', 'FALLBACK_USED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Branch',
        columns: [
          col('branchCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('branchaddressId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('businessHours', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('businessId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('countryCode', 'text', {
            notNull: true,
            default: lit('US'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isPrimary', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('registrationNumber', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('taxId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('timezoneId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('website', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Branch_countryCode_check_1d55318e',
            sql`"countryCode" IN ('US', 'CA', 'MX', 'GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'CH', 'SE', 'NO', 'DK', 'FI', 'PT', 'IE', 'AT', 'PL', 'CZ', 'HU', 'RO', 'BG', 'HR', 'RS', 'IS', 'GR', 'LU', 'MT', 'CY', 'EE', 'LV', 'LT', 'SK', 'SI', 'JP', 'CN', 'IN', 'KR', 'SG', 'HK', 'TW', 'TH', 'MY', 'ID', 'PH', 'VN', 'PK', 'BD', 'LK', 'MM', 'KZ', 'UZ', 'NP', 'KH', 'LA', 'AF', 'IQ', 'IR', 'YE', 'SY', 'JO', 'AE', 'SA', 'IL', 'QA', 'KW', 'BH', 'OM', 'TR', 'LB', 'PS', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'VE', 'PY', 'BO', 'EC', 'GY', 'SR', 'ZA', 'NG', 'EG', 'KE', 'TZ', 'UG', 'GH', 'ET', 'MA', 'AO', 'MZ', 'ZM', 'MW', 'BW', 'NA', 'MU', 'SC', 'MG', 'LS', 'SZ', 'BI', 'RW', 'DJ', 'GN', 'CM', 'CI', 'SN', 'ML', 'BF', 'NE', 'TD', 'CF', 'CG', 'GA', 'GQ', 'BJ', 'TG', 'ZW', 'LY', 'TN', 'DZ', 'SD', 'SS', 'ER', 'AU', 'NZ', 'FJ', 'PG', 'SB', 'WS', 'TO', 'VU', 'NC', 'PF', 'FM', 'MH', 'PW', 'KI', 'GT', 'CR', 'PA', 'HN', 'SV', 'NI', 'BZ', 'DO', 'CU', 'JM', 'HT', 'BB', 'TT', 'BS', 'BM', 'UA', 'RU', 'BY', 'MD', 'GE')`,
          ),
          checkExpression(
            'Branch_status_check_4c723968',
            sql`"status" IN ('ACTIVE', 'INACTIVE', 'MAINTENANCE', 'ARCHIVED', 'CLOSED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BranchAddress',
        columns: [
          col('bboxEast', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('bboxNorth', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('bboxSouth', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('bboxWest', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('city', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('country', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('houseNumber', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('importance', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isPrimary', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isVerified', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isoCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lat', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('lon', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('neighbourhood', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('osmId', 'int8', { codecRef: { codecId: 'pg/int8@1' } }),
          col('osmType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('placeId', 'int8', { codecRef: { codecId: 'pg/int8@1' } }),
          col('placeRank', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('postalCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('quarter', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('state', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('stateDistrict', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('street', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BranchAddress_isoCode_check_0a846e8c',
            sql`"isoCode" IN ('US', 'CA', 'MX', 'GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'CH', 'SE', 'NO', 'DK', 'FI', 'PT', 'IE', 'AT', 'PL', 'CZ', 'HU', 'RO', 'BG', 'HR', 'RS', 'IS', 'GR', 'LU', 'MT', 'CY', 'EE', 'LV', 'LT', 'SK', 'SI', 'JP', 'CN', 'IN', 'KR', 'SG', 'HK', 'TW', 'TH', 'MY', 'ID', 'PH', 'VN', 'PK', 'BD', 'LK', 'MM', 'KZ', 'UZ', 'NP', 'KH', 'LA', 'AF', 'IQ', 'IR', 'YE', 'SY', 'JO', 'AE', 'SA', 'IL', 'QA', 'KW', 'BH', 'OM', 'TR', 'LB', 'PS', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'VE', 'PY', 'BO', 'EC', 'GY', 'SR', 'ZA', 'NG', 'EG', 'KE', 'TZ', 'UG', 'GH', 'ET', 'MA', 'AO', 'MZ', 'ZM', 'MW', 'BW', 'NA', 'MU', 'SC', 'MG', 'LS', 'SZ', 'BI', 'RW', 'DJ', 'GN', 'CM', 'CI', 'SN', 'ML', 'BF', 'NE', 'TD', 'CF', 'CG', 'GA', 'GQ', 'BJ', 'TG', 'ZW', 'LY', 'TN', 'DZ', 'SD', 'SS', 'ER', 'AU', 'NZ', 'FJ', 'PG', 'SB', 'WS', 'TO', 'VU', 'NC', 'PF', 'FM', 'MH', 'PW', 'KI', 'GT', 'CR', 'PA', 'HN', 'SV', 'NI', 'BZ', 'DO', 'CU', 'JM', 'HT', 'BB', 'TT', 'BS', 'BM', 'UA', 'RU', 'BY', 'MD', 'GE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BranchHoliday',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('date', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('holidayId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updateAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'BranchManager',
        columns: [
          col('assignedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('canceledOn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isOwner', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('isSelfEmployed', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('managerStatus', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BranchManager_managerStatus_check_64249b1f',
            sql`"managerStatus" IN ('ACTIVE', 'ON_LEAVE', 'PENDING_SETUP', 'INVITATION_SENT', 'DEACTIVATED', 'TERMINATED', 'PROBATION')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BranchManagerEmployee',
        columns: [
          col('branchManagerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['branchManagerId', 'employeeId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'BranchWeekend',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('dayName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isWeekend', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('weekDayId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'BusIpInfo',
        columns: [
          col('city', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('cityCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('country', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('countryName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('inEu', 'bool', { codecRef: { codecId: 'pg/bool@1' } }),
          col('ip', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ipVersion', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('latitude', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('longitude', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('network', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('region', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('regionCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('requestCount', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'BusToken',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('token', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tokenType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BusToken_tokenType_check_e7356d65',
            sql`"tokenType" IN ('RESET_PASSWORD_VERIFICATION', 'EMAIL_VERIFICATION', 'SECONDARY_EMAIL_VERIFICATION', 'PRIMARY_EMAIL_UPDATE_VERIFICATION')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Business',
        columns: [
          col('businessDescription', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('businessName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('countryCode', 'text', {
            notNull: true,
            default: lit('US'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('currencyCode', 'text', {
            notNull: true,
            default: lit('USD'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('currencyLockedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dateOfRegistration', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('industryId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('isCompleted', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isSelfEmployed', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('profileId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('registrationNo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Business_countryCode_check_1d55318e',
            sql`"countryCode" IN ('US', 'CA', 'MX', 'GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'CH', 'SE', 'NO', 'DK', 'FI', 'PT', 'IE', 'AT', 'PL', 'CZ', 'HU', 'RO', 'BG', 'HR', 'RS', 'IS', 'GR', 'LU', 'MT', 'CY', 'EE', 'LV', 'LT', 'SK', 'SI', 'JP', 'CN', 'IN', 'KR', 'SG', 'HK', 'TW', 'TH', 'MY', 'ID', 'PH', 'VN', 'PK', 'BD', 'LK', 'MM', 'KZ', 'UZ', 'NP', 'KH', 'LA', 'AF', 'IQ', 'IR', 'YE', 'SY', 'JO', 'AE', 'SA', 'IL', 'QA', 'KW', 'BH', 'OM', 'TR', 'LB', 'PS', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'VE', 'PY', 'BO', 'EC', 'GY', 'SR', 'ZA', 'NG', 'EG', 'KE', 'TZ', 'UG', 'GH', 'ET', 'MA', 'AO', 'MZ', 'ZM', 'MW', 'BW', 'NA', 'MU', 'SC', 'MG', 'LS', 'SZ', 'BI', 'RW', 'DJ', 'GN', 'CM', 'CI', 'SN', 'ML', 'BF', 'NE', 'TD', 'CF', 'CG', 'GA', 'GQ', 'BJ', 'TG', 'ZW', 'LY', 'TN', 'DZ', 'SD', 'SS', 'ER', 'AU', 'NZ', 'FJ', 'PG', 'SB', 'WS', 'TO', 'VU', 'NC', 'PF', 'FM', 'MH', 'PW', 'KI', 'GT', 'CR', 'PA', 'HN', 'SV', 'NI', 'BZ', 'DO', 'CU', 'JM', 'HT', 'BB', 'TT', 'BS', 'BM', 'UA', 'RU', 'BY', 'MD', 'GE')`,
          ),
          checkExpression(
            'Business_currencyCode_check_cd34b131',
            sql`"currencyCode" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BusinessBusinessType',
        columns: [
          col('businessId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('businessTypeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'BusinessLogo',
        columns: [
          col('businessId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('checksum', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('dimensions', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('tags', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('uploadedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BusinessLogo_tags_elem_not_null_aecbe9e2',
            sql`array_position("tags", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BusinessSubscription',
        columns: [
          col('autoRenew', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('billingCycle', 'text', {
            notNull: true,
            default: lit('MONTHLY'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('canceledAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('cancellationReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('currentPeriodEnd', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('currentPeriodStart', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('discountPercentage', 'numeric(5,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 5, scale: 2 } },
          }),
          col('extraEmployeeTotalFee', 'numeric(10,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('extraEmployeesCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('lastPaymentDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('lastPaymentStatus', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('nextBillingDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('planId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('stripeSubscriptionId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('subscriptionStatus', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('totalAmount', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('trialEndsAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'BusinessSubscription_billingCycle_check_09267f05',
            sql`"billingCycle" IN ('MONTHLY', 'QUARTERLY', 'YEARLY')`,
          ),
          checkExpression(
            'BusinessSubscription_lastPaymentStatus_check_b6f80f3b',
            sql`"lastPaymentStatus" IN ('FREE', 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED')`,
          ),
          checkExpression(
            'BusinessSubscription_subscriptionStatus_check_cfc62815',
            sql`"subscriptionStatus" IN ('TRIALING', 'ACTIVE', 'PAST_DUE', 'CANCELED', 'EXPIRED', 'SUSPENDED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'BusinessType',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('liabilityDescription', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('taxationDescription', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Country',
        columns: [
          col('code', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('currencyCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Country_code_check_ac618392',
            sql`"code" IN ('US', 'CA', 'MX', 'GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'CH', 'SE', 'NO', 'DK', 'FI', 'PT', 'IE', 'AT', 'PL', 'CZ', 'HU', 'RO', 'BG', 'HR', 'RS', 'IS', 'GR', 'LU', 'MT', 'CY', 'EE', 'LV', 'LT', 'SK', 'SI', 'JP', 'CN', 'IN', 'KR', 'SG', 'HK', 'TW', 'TH', 'MY', 'ID', 'PH', 'VN', 'PK', 'BD', 'LK', 'MM', 'KZ', 'UZ', 'NP', 'KH', 'LA', 'AF', 'IQ', 'IR', 'YE', 'SY', 'JO', 'AE', 'SA', 'IL', 'QA', 'KW', 'BH', 'OM', 'TR', 'LB', 'PS', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'VE', 'PY', 'BO', 'EC', 'GY', 'SR', 'ZA', 'NG', 'EG', 'KE', 'TZ', 'UG', 'GH', 'ET', 'MA', 'AO', 'MZ', 'ZM', 'MW', 'BW', 'NA', 'MU', 'SC', 'MG', 'LS', 'SZ', 'BI', 'RW', 'DJ', 'GN', 'CM', 'CI', 'SN', 'ML', 'BF', 'NE', 'TD', 'CF', 'CG', 'GA', 'GQ', 'BJ', 'TG', 'ZW', 'LY', 'TN', 'DZ', 'SD', 'SS', 'ER', 'AU', 'NZ', 'FJ', 'PG', 'SB', 'WS', 'TO', 'VU', 'NC', 'PF', 'FM', 'MH', 'PW', 'KI', 'GT', 'CR', 'PA', 'HN', 'SV', 'NI', 'BZ', 'DO', 'CU', 'JM', 'HT', 'BB', 'TT', 'BS', 'BM', 'UA', 'RU', 'BY', 'MD', 'GE')`,
          ),
          checkExpression(
            'Country_currencyCode_check_cd34b131',
            sql`"currencyCode" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'CountryPrice',
        columns: [
          col('countryId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('currencyCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('extraEmployeeFee', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('planId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('pricePerMonth', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'CountryPrice_currencyCode_check_cd34b131',
            sql`"currencyCode" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'CurrencyConfig',
        columns: [
          col('code', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('locale', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('precision', 'int4', {
            notNull: true,
            default: lit(2),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('symbol', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['code']),
          checkExpression(
            'CurrencyConfig_code_check_34fed87c',
            sql`"code" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'DeletedAccount',
        columns: [
          col('dataRetentionUntil', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deletedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deletionReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('originalEmails', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('originalUserId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('scheduledPermanentDeletionAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'DeletedAccount_status_check_c85a3565',
            sql`"status" IN ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Device',
        columns: [
          col('deviceId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('firstSeen', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isTrusted', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('lastSeen', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('model', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('os', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('riskScore', 'int4', { default: lit(0), codecRef: { codecId: 'pg/int4@1' } }),
          col('type', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Employee',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('department', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('employmentNo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('extension', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('jobTitle', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('lastPromotion', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('nextReview', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('payScheduleId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('position', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('socialSecurity', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('taxId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('workEmail', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('workPhone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeBiometric',
        columns: [
          col('canceledOn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('enrolledAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('provider', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('providerUserId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('templateRef', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeeBiometric_provider_check_331220b6',
            sql`"provider" IN ('DEVICE', 'PASSKEY', 'EXTERNAL')`,
          ),
          checkExpression(
            'EmployeeBiometric_status_check_076bbd37',
            sql`"status" IN ('ACTIVE', 'DISABLED', 'REVOKED', 'CANCELED')`,
          ),
          checkExpression(
            'EmployeeBiometric_type_check_c9d2a4e5',
            sql`"type" IN ('FACE', 'FINGERPRINT', 'VOICE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeDocument',
        columns: [
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('documentType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiryDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileSize', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('fileType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileUrl', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isConfidential', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isCurrent', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isVerified', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('replacesId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('uploadedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('verifiedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('verifiedBy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('version', 'text', { default: lit('1.0'), codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeeDocument_documentType_check_93cc24fe',
            sql`"documentType" IN ('CONTRACT', 'ID_VERIFICATION', 'RESUME', 'DEGREE_CERTIFICATE', 'TRAINING_CERTIFICATE', 'PERFORMANCE_REVIEW', 'PAYROLL_DOCUMENT', 'TAX_FORM', 'VISA_PERMIT', 'BACKGROUND_CHECK', 'NDA', 'POLICY_ACKNOWLEDGMENT', 'INCIDENT_REPORT', 'AWARD_RECOGNITION', 'OTHER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('employmentStatusId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedByManagerId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeEmploymentType',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('employmentType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('endBy', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('startOn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeeEmploymentType_employmentType_check_71b1ff91',
            sql`"employmentType" IN ('FULLTIME', 'PARTTIME', 'APPRENTICE', 'INTERNSHIP', 'TEMPORARY', 'CASUAL', 'SEASONAL', 'VOLUNTEER', 'ON_CALL')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeInvitationToken',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('managerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('token', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeeInvitationToken_status_check_5494e9d8',
            sql`"status" IN ('PENDING', 'ACCEPTED', 'REJECTD', 'EXPIRED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeePayData',
        columns: [
          col('Currency', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('canceledOn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('hourlyWage', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('initialWeeklyHours', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('monthlySalaray', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('status', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('wageSystem', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeePayData_Currency_check_d3f2565f',
            sql`"Currency" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
          checkExpression(
            'EmployeePayData_status_check_438e00ef',
            sql`"status" IN ('CURRENT', 'HISTORICAL')`,
          ),
          checkExpression(
            'EmployeePayData_wageSystem_check_74373282',
            sql`"wageSystem" IN ('HOURLY', 'SALARY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        columns: [
          col('canceledOn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('changeType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('changedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('changedBy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('currency', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('effectiveDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('hourlyWage', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('monthlySalary', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('newCycle', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('newPayScheduleId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('oldCurrency', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('oldCycle', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('oldHourlyWage', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('oldMonthlySalary', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('oldWageSystem', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('oldWeeklyHours', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('payDataId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('wageSystem', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('weeklyHours', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeePayDataHistory_currency_check_a490681f',
            sql`"currency" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
          checkExpression(
            'EmployeePayDataHistory_newCycle_check_400dfc96',
            sql`"newCycle" IN ('WEEKLY', 'BIWEEKLY', 'MONTHLY', 'CUSTOM')`,
          ),
          checkExpression(
            'EmployeePayDataHistory_oldCycle_check_9c0b88c3',
            sql`"oldCycle" IN ('WEEKLY', 'BIWEEKLY', 'MONTHLY', 'CUSTOM')`,
          ),
          checkExpression(
            'EmployeePayDataHistory_oldWageSystem_check_44ab385b',
            sql`"oldWageSystem" IN ('HOURLY', 'SALARY')`,
          ),
          checkExpression(
            'EmployeePayDataHistory_wageSystem_check_74373282',
            sql`"wageSystem" IN ('HOURLY', 'SALARY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeShiftTemplateId', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('settingsLocationType', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('weekDayId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeeShiftLocationSettings_settingsLocationType_che_309d2c66',
            sql`"settingsLocationType" IN ('ON_SITE', 'REMOTE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeShiftTemplate',
        columns: [
          col('canceledOn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('effectiveDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('scheduleTypeEnum', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shiftTemplateId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EmployeeShiftTemplate_scheduleTypeEnum_check_974b3b56',
            sql`"scheduleTypeEnum" IN ('ON_SITE', 'HYBRID', 'REMOTE', 'UNKNOWN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmployeeShiftTemplateHistory',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeShiftTemplateId', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('managerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'EmploymentStatus',
        columns: [
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('status', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Holiday',
        columns: [
          col('country', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('date', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('holidayType', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('province', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'HolidayTranslation',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('holidayId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('languageCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('translatedName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Incident',
        columns: [
          col('actionTaken', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('employeeId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('followUpRequired', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('occurredAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('reportedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('reporterId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('resolvedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('severity', 'text', {
            notNull: true,
            default: lit('MEDIUM'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Incident_severity_check_5e5a5e80',
            sql`"severity" IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')`,
          ),
          checkExpression(
            'Incident_type_check_071a2d2a',
            sql`"type" IN ('SAFETY', 'HARASSMENT', 'PERFORMANCE', 'THEFT', 'DATA_BREACH', 'EQUIPMENT_DAMAGE', 'OTHER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Industry',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'InvitMyCompany',
        columns: [
          col('companyName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ivitedBy', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Invoice',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('discountAmount', 'numeric(10,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('dueDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('invoiceNumber', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('issueDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('lineItems', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('paidAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('paymentDueDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('pdfUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('stripeInvoiceId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('subscriptionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('subtotalAmount', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('taxAmount', 'numeric(10,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('taxRate', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('totalAmount', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Invoice_status_check_c3622e5d',
            sql`"status" IN ('FAILED', 'PENDING', 'PAID', 'OVERDUE', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Language',
        columns: [
          col('code', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isRTL', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nativeName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sortOrder', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['code'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Notification',
        columns: [
          col('actions', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('channel', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deliveredAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('metadata', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('scheduledAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Notification_channel_check_51eed3a0',
            sql`"channel" IN ('EMAIL', 'SMS', 'PUSH', 'WEB')`,
          ),
          checkExpression(
            'Notification_type_check_cf6f92a8',
            sql`"type" IN ('INFO', 'WARNING', 'REMINDER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'NotificationRecipient',
        columns: [
          col('actionTaken', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('notificationId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('readAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('recipientId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('senderId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('token', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'OnboardingState',
        columns: [
          col('firstSeenAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lastSeenAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('loginCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('setupBannerDismissedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'OvertimeRule',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dailyThresholdHours', 'int4', {
            notNull: true,
            default: lit(8),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('doubleTimeDailyHours', 'int4', {
            notNull: true,
            default: lit(12),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('doubleTimeMultiplier', 'float8', {
            notNull: true,
            default: lit(2),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('holidayMultiplier', 'float8', {
            notNull: true,
            default: lit(1.5),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('overtimeMultiplier', 'float8', {
            notNull: true,
            default: lit(1.5),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('weeklyThresholdHours', 'int4', {
            notNull: true,
            default: lit(40),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PayDate',
        columns: [
          col('canceledOn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endsOn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('payDataId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('processedDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('startsOn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('FUTURE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PayDate_status_check_ad2b7bc3',
            sql`"status" IN ('PASSED', 'CURRENT', 'FUTURE', 'CANCELED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PaySchedule',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('compensationCycle', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('customPattern', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('frequency', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paymentDay', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('wageSystem', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PaySchedule_compensationCycle_check_e5af9bd1',
            sql`"compensationCycle" IN ('WEEKLY', 'BIWEEKLY', 'MONTHLY', 'CUSTOM')`,
          ),
          checkExpression(
            'PaySchedule_wageSystem_check_74373282',
            sql`"wageSystem" IN ('HOURLY', 'SALARY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PayScheduleHistory',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('changeType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('changedByEmployeeId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('changedByProfileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('changesJson', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('compensationCycle', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('customPattern', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('frequency', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('payScheduleId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paymentDay', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('version', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('wageSystem', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PayScheduleHistory_changeType_check_bfe098c3',
            sql`"changeType" IN ('CREATE', 'UPDATE', 'DELETE')`,
          ),
          checkExpression(
            'PayScheduleHistory_compensationCycle_check_e5af9bd1',
            sql`"compensationCycle" IN ('WEEKLY', 'BIWEEKLY', 'MONTHLY', 'CUSTOM')`,
          ),
          checkExpression(
            'PayScheduleHistory_wageSystem_check_74373282',
            sql`"wageSystem" IN ('HOURLY', 'SALARY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Payment',
        columns: [
          col('amount', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('currencyCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('failureReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('gatewayResponse', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paymentDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('paymentGateway', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paymentMethodId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('referenceId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('refundAmount', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('refundReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('refundedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('subscriptionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Payment_currencyCode_check_cd34b131',
            sql`"currencyCode" IN ('AED', 'AUD', 'CAD', 'CHF', 'BND', 'CNY', 'EUR', 'BHD', 'GBP', 'INR', 'JPY', 'NZD', 'RUB', 'SEK', 'SGD', 'TRY', 'USD', 'ZAR', 'BBD', 'BMD', 'BSD', 'BZD', 'CRC', 'CUP', 'DOP', 'GTQ', 'HNL', 'HTG', 'JMD', 'MXN', 'NIO', 'PAB', 'TTD', 'XCD', 'ARS', 'BOB', 'BRL', 'CLP', 'COP', 'GYD', 'PEN', 'PYG', 'SRD', 'UYU', 'VES', 'ALL', 'AMD', 'AZN', 'BGN', 'BYN', 'CZK', 'DKK', 'GEL', 'HRK', 'HUF', 'ISK', 'MDL', 'MKD', 'NOK', 'PLN', 'RON', 'RSD', 'UAH', 'FOK', 'GGP', 'GIP', 'IMP', 'JEP', 'AFN', 'BDT', 'BTN', 'HKD', 'IDR', 'ILS', 'IRR', 'IQD', 'JOD', 'KGS', 'KHR', 'KRW', 'KWD', 'KZT', 'LAK', 'LBP', 'LKR', 'MMK', 'MOP', 'MVR', 'MYR', 'NPR', 'OMR', 'PHP', 'PKR', 'QAR', 'SAR', 'SYP', 'THB', 'TJS', 'TMT', 'TWD', 'UZS', 'VND', 'YER', 'AOA', 'BIF', 'BWP', 'CVE', 'DJF', 'DZD', 'EGP', 'ERN', 'ETB', 'GHS', 'GMD', 'GNF', 'KES', 'KMF', 'LRD', 'LSL', 'LYD', 'MAD', 'MGA', 'MRU', 'MUR', 'MWK', 'MZN', 'NAD', 'NGN', 'RWF', 'SCR', 'SDG', 'SOS', 'SSP', 'STN', 'SZL', 'TND', 'TZS', 'UGX', 'XAF', 'XOF', 'ZMW', 'ZWL', 'FJD', 'KID', 'PGK', 'SBD', 'TOP', 'TVD', 'VUV', 'WST', 'XPF', 'BTC', 'ETH', 'USDT', 'XAG', 'XAU', 'XDR', 'XPD', 'XPT')`,
          ),
          checkExpression(
            'Payment_status_check_141f747a',
            sql`"status" IN ('FREE', 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PaymentMethod',
        columns: [
          col('billingAddressCity', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('billingAddressCountry', 'text', {
            default: lit('US'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('billingAddressLine1', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('billingAddressLine2', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('billingAddressPostalCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('billingAddressState', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('brand', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('country', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('expMonth', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('expYear', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('fingerprint', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isDefault', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('last4', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('paymentMethodId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('provider', 'text', {
            notNull: true,
            default: lit('stripe'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('stripeCustomerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PaymentMethod_type_check_a7e11b2f',
            sql`"type" IN ('CREDIT_CARD', 'DEBIT_CARD', 'PAYPAL', 'BANK_TRANSFER', 'STRIPE', 'OTHER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Payroll',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('disbursementType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('doubleTimeHours', 'float8', {
            default: lit(0),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('doubleTimePay', 'float8', { default: lit(0), codecRef: { codecId: 'pg/float8@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('grossPay', 'float8', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('holidayHours', 'float8', { default: lit(0), codecRef: { codecId: 'pg/float8@1' } }),
          col('hourlyWage', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('monthlyWage', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('netPay', 'float8', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('overtimeHours', 'float8', { default: lit(0), codecRef: { codecId: 'pg/float8@1' } }),
          col('overtimePay', 'float8', { default: lit(0), codecRef: { codecId: 'pg/float8@1' } }),
          col('partialAmount', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('payDateId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paymentDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('regularHours', 'float8', { default: lit(0), codecRef: { codecId: 'pg/float8@1' } }),
          col('regularPay', 'float8', { default: lit(0), codecRef: { codecId: 'pg/float8@1' } }),
          col('status', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('totalBonuses', 'float8', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('totalDeductions', 'float8', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('wageSystem', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Payroll_disbursementType_check_e62c99a8',
            sql`"disbursementType" IN ('FULL', 'PARTIAL')`,
          ),
          checkExpression(
            'Payroll_status_check_20f5036c',
            sql`"status" IN ('NOTSTARTED', 'CALCULATING', 'CALCULATED', 'REVIEWED', 'EXPORTED', 'COMPLETED', 'CANCELLED')`,
          ),
          checkExpression(
            'Payroll_wageSystem_check_74373282',
            sql`"wageSystem" IN ('HOURLY', 'SALARY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PayrollBonus',
        columns: [
          col('amount', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('payrollId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', {
            notNull: true,
            default: lit('CUSTOM'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PayrollBonus_type_check_0b6351f5',
            sql`"type" IN ('PERFORMANCE', 'REFERRAL', 'HOLIDAY', 'COMMISSION', 'SIGNING', 'RETENTION', 'CUSTOM')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PayrollDeduction',
        columns: [
          col('amount', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('payrollId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', {
            notNull: true,
            default: lit('CUSTOM'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PayrollDeduction_type_check_33e4c502',
            sql`"type" IN ('UNIFORM', 'EQUIPMENT', 'ADVANCE', 'GARNISHMENT', 'PARKING', 'MEAL', 'CUSTOM')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PerformanceGoal',
        columns: [
          col('achieved', 'bool', { codecRef: { codecId: 'pg/bool@1' } }),
          col('comments', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rating', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('reviewId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('weight', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PerformanceReview',
        columns: [
          col('areasForImprovement', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('completedDate', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('developmentPlan', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('dueDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('employeeSigned', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isConfidential', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('overallRating', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('promotionReadiness', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('reviewPeriod', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reviewType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reviewerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('secondReviewerId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('SCHEDULED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('strengths', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PerformanceReview_promotionReadiness_check_65c55c26',
            sql`"promotionReadiness" IN ('READY_NOW', 'READY_IN_6MONTHS', 'READY_IN_1YEAR', 'NEEDS_MORE_DEVELOPMENT')`,
          ),
          checkExpression(
            'PerformanceReview_reviewType_check_fc426d91',
            sql`"reviewType" IN ('PROBATION', 'QUARTERLY', 'ANNUAL', 'PROMOTION', 'PROJECT', 'Y360', 'AD_HOC')`,
          ),
          checkExpression(
            'PerformanceReview_status_check_715f20b0',
            sql`"status" IN ('SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'ACKNOWLEDGED', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Profile',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('emergencyContactName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('emergencyContactPhone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('emergencyContactRelation', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isEmployee', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('locale', 'text', {
            notNull: true,
            default: lit('en'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('profileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('profileRole', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('profileStatus', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('timezoneId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Profile_profileRole_check_5642ef4e',
            sql`"profileRole" IN ('OWNER', 'MANAGER', 'EMPLOYEE', 'SELFEMPLOYED')`,
          ),
          checkExpression(
            'Profile_profileStatus_check_4558827f',
            sql`"profileStatus" IN ('ACTIVE', 'INACTIVE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ProfileImage',
        columns: [
          col('checksum', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('dimensions', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tags', 'text[]', {
            notNull: true,
            default: lit([]),
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('uploadedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ProfileImage_tags_elem_not_null_aecbe9e2',
            sql`array_position("tags", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ProfileShiftNotificationSettings',
        columns: [
          col('breakEndReminderEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('breakStartReminderEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shiftEndReminderEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('shiftStartReminderEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('soundEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('vibrateEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('workRemindersEnabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PublicContact',
        columns: [
          col('assignedTo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('company', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('firstName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('inquiryType', 'text', {
            notNull: true,
            default: lit('GENERAL'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('ipAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('lastName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('newsletterSubscription', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('pageUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('NEW'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('subject', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tags', 'text[]', { notNull: true, codecRef: { codecId: 'pg/text@1', many: true } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PublicContact_inquiryType_check_5f1a8b5e',
            sql`"inquiryType" IN ('GENERAL', 'SUPPORT', 'SALES', 'PARTNERSHIP', 'FEEDBACK', 'OTHER')`,
          ),
          checkExpression(
            'PublicContact_status_check_9303ba9d',
            sql`"status" IN ('NEW', 'IN_PROGRESS', 'AWAITING_RESPONSE', 'RESPONDED', 'RESOLVED', 'CLOSED', 'SPAM')`,
          ),
          checkExpression(
            'PublicContact_tags_elem_not_null_aecbe9e2',
            sql`array_position("tags", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PublicPageEvent',
        columns: [
          col('city', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('continent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('country', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('event', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ip', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('latitude', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('longitude', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('path', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('referrer', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('region', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('source', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('timezone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('visitorSessionId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'RateLimit',
        columns: [
          col('attempts', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endPoint', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('ipAddress', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lastAttempt', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('rateLimitableId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('rateLimitableType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ReviewComment',
        columns: [
          col('authorId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('comment', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isPrivate', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('reviewId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ReviewCompetency',
        columns: [
          col('comments', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('competency', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rating', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('reviewId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Session',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('data', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sid', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftAttendanceAction',
        columns: [
          col('acknowledgedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('acknowledgedBy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('acknowledgementStatus', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('attendanceAction', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('estimatedArrivalTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('managerNote', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('note', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shiftTemplateDayId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ShiftAttendanceAction_acknowledgementStatus_check_1caddb61',
            sql`"acknowledgementStatus" IN ('PENDING', 'ACKNOWLEDGED')`,
          ),
          checkExpression(
            'ShiftAttendanceAction_attendanceAction_check_79565de0',
            sql`"attendanceAction" IN ('LATE', 'ABSENCE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftBreakTemplate',
        columns: [
          col('archivedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isEndNextDay', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shiftDayTemplateId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftDayTemplate',
        columns: [
          col('archivedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isEndNextDay', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('shiftTemplateId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('version', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('weekdayId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftEditBreakDispute',
        columns: [
          col('adjustedEnd', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('adjustedStart', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('breakId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('disputedEnd', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('disputedStart', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('editStatus', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('originalEnd', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('originalStart', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('shiftEditId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ShiftEditBreakDispute_editStatus_check_e5dbede1',
            sql`"editStatus" IN ('PENDING', 'APPROVED', 'REJECTED', 'AUTO_APPLIED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftEditRequest',
        columns: [
          col('actualShiftId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('adjustedEndTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('adjustedStartTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('disputedShiftEndTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('disputedShiftStartTime', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('editStatus', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('evidenceNote', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('initiatedByProfileId', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('initiatedByType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('originalShiftEndTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('originalShiftStartTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('reason', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('resolutionNote', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('resolvedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('resolvedById', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ShiftEditRequest_editStatus_check_e5dbede1',
            sql`"editStatus" IN ('PENDING', 'APPROVED', 'REJECTED', 'AUTO_APPLIED')`,
          ),
          checkExpression(
            'ShiftEditRequest_initiatedByType_check_80725b15',
            sql`"initiatedByType" IN ('OWNER', 'MANAGER', 'EMPLOYEE', 'SELFEMPLOYED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftOverrides',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endTime', 'time(6)', {
            codecRef: { codecId: 'pg/time-string@1', typeParams: { precision: 6 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('overrideDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('shiftTemplateId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'time(6)', {
            codecRef: { codecId: 'pg/time-string@1', typeParams: { precision: 6 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ShiftTemplate',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('shiftName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'StripeCustomer',
        columns: [
          col('branchId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('customerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'SubscriptionPlan',
        columns: [
          col('billingCycle', 'text', {
            notNull: true,
            default: lit('MONTHLY'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('features', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('includedEmployees', 'int4', {
            notNull: true,
            default: lit(10),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('isCustom', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('maxBranches', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('maxStorage', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('trialPeriodDays', 'int4', { default: lit(14), codecRef: { codecId: 'pg/int4@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'SubscriptionPlan_billingCycle_check_09267f05',
            sql`"billingCycle" IN ('MONTHLY', 'QUARTERLY', 'YEARLY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'SubscriptionUsage',
        columns: [
          col('activeEmployees', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('branchesUsed', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('featuresUsed', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('month', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('storageUsedMB', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('subscriptionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TimeOffAttachment',
        columns: [
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('fileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fileUrl', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('requestId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('uploadedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TimeOffRequest',
        columns: [
          col('approvedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('approvedBy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('calendarEventId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('denialReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('deniedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deniedBy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('durationDays', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('employeeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('hours', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isAllDay', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('paid', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('requestedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('startDate', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('year', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'TimeOffRequest_status_check_bd15cce5',
            sql`"status" IN ('PENDING', 'APPROVED', 'DENIED', 'CANCELLED')`,
          ),
          checkExpression(
            'TimeOffRequest_type_check_cae51633',
            sql`"type" IN ('VACATION', 'SICK', 'PERSONAL', 'BEREAVEMENT', 'JURY_DUTY', 'MILITARY', 'FMLA', 'UNPAID', 'OTHER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Timezone',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('regions', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Timezone_regions_elem_not_null_0c7680bd',
            sql`array_position("regions", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'TwoFactorConfirmation',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'TwoFactorToken',
        columns: [
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expires', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('token', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('accountType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('firstName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isBusiness', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('isTwoFactorEnabled', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('lastName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('profileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('theme', 'text', {
            notNull: true,
            default: lit('DARK'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'User_accountType_check_6151718e',
            sql`"accountType" IN ('BUSINESS', 'INDEPENDENT')`,
          ),
          checkExpression('User_status_check_ee520df2', sql`"status" IN ('ACTIVE', 'INACTIVE')`),
          checkExpression('User_theme_check_2defcf7a', sql`"theme" IN ('LIGHT', 'DARK', 'SYSTEM')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'UserContact',
        columns: [
          col('assignedTo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('closedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('contactPreference', 'text', {
            notNull: true,
            default: lit('EMAIL'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('inquiryType', 'text', {
            notNull: true,
            default: lit('GENERAL'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('pageUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('profileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('respondedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('response', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('NEW'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('subject', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tags', 'text[]', { notNull: true, codecRef: { codecId: 'pg/text@1', many: true } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('urgency', 'text', {
            notNull: true,
            default: lit('NORMAL'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'UserContact_contactPreference_check_bd1d810d',
            sql`"contactPreference" IN ('EMAIL', 'PHONE', 'IN_APP')`,
          ),
          checkExpression(
            'UserContact_inquiryType_check_33f9bfbd',
            sql`"inquiryType" IN ('GENERAL', 'SUPPORT', 'BUG_REPORT', 'FEATURE_REQUEST', 'BILLING', 'ACCOUNT', 'TECHNICAL', 'FEEDBACK', 'OTHER')`,
          ),
          checkExpression(
            'UserContact_status_check_9303ba9d',
            sql`"status" IN ('NEW', 'IN_PROGRESS', 'AWAITING_RESPONSE', 'RESPONDED', 'RESOLVED', 'CLOSED', 'SPAM')`,
          ),
          checkExpression(
            'UserContact_tags_elem_not_null_aecbe9e2',
            sql`array_position("tags", NULL) IS NULL`,
          ),
          checkExpression(
            'UserContact_urgency_check_8646a894',
            sql`"urgency" IN ('LOW', 'NORMAL', 'HIGH', 'URGENT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'UserEmail',
        columns: [
          col('deletedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('verifiedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'UserEmail_type_check_bf06c6b2',
            sql`"type" IN ('PRIMARY', 'RECOVERY', 'TEMPORARY')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'UserPreference',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('selectedProfileId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'VisitorConsent',
        columns: [
          col('acceptedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('analyticsCookies', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('consentMethod', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('consentVersion', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('cookieConsent', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('expiresAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('functionalCookies', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ip', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('visitorSessionId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'VisitorGeo',
        columns: [
          col('botDetails', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('botPattern', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('city', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('cityCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('country', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('countryName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('inEu', 'bool', { codecRef: { codecId: 'pg/bool@1' } }),
          col('ip', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ipVersion', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('isBot', 'bool', { codecRef: { codecId: 'pg/bool@1' } }),
          col('lang', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('latitude', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('longitude', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('network', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('region', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('regionCode', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('requestCount', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('timezone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Weekday',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'bounces',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('contactId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sendId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'bounces_type_check_91443ef8',
            sql`"type" IN ('HARD', 'SOFT', 'COMPLAINT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'campaign_lists',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('listId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'campaigns',
        columns: [
          col('bouncedEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('clickedEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('deliveredEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('fromEmail', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('fromName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('openedEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('replyTo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('scheduledAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('sentAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('sentEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('DRAFT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('subject', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('templateId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('totalEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('unsubscribedEmails', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'campaigns_status_check_a309a786',
            sql`"status" IN ('DRAFT', 'SCHEDULED', 'SENDING', 'COMPLETED', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'clicks',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('contactId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ipAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('sendId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'contact_lists',
        columns: [
          col('contactId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('listId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'contacts',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('customFields', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('firstName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lastName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'mailing_lists',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'opens',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('contactId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ipAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('sendId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'sends',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('contactId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('error', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('messageId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'sends_status_check_063a4ceb',
            sql`"status" IN ('PENDING', 'SENDING', 'SENT', 'DELIVERED', 'BOUNCED', 'OPENED', 'CLICKED', 'UNSUBSCRIBED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'templates',
        columns: [
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('isDefault', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('subject', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', {
            notNull: true,
            default: lit('HTML'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('variables', 'json', { codecRef: { codecId: 'pg/json@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'templates_type_check_15475a44',
            sql`"type" IN ('HTML', 'PLAIN_TEXT', 'MARKDOWN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'unsubscribes',
        columns: [
          col('campaignId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('contactId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('sendId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BranchAddress',
        constraint: 'BranchAddress_osmId_key',
        columns: ['osmId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BranchHoliday',
        constraint: 'BranchHoliday_branchId_holidayId_key',
        columns: ['branchId', 'holidayId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BranchWeekend',
        constraint: 'BranchWeekend_branchId_weekDayId_key',
        columns: ['branchId', 'weekDayId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BusIpInfo',
        constraint: 'BusIpInfo_userId_ip_key',
        columns: ['userId', 'ip'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BusToken',
        constraint: 'BusToken_token_key',
        columns: ['token'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BusinessBusinessType',
        constraint: 'BusinessBusinessType_businessId_key',
        columns: ['businessId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BusinessSubscription',
        constraint: 'BusinessSubscription_branchId_key',
        columns: ['branchId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BusinessType',
        constraint: 'BusinessType_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Country',
        constraint: 'Country_code_key',
        columns: ['code'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Country',
        constraint: 'Country_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'CountryPrice',
        constraint: 'CountryPrice_planId_countryId_key',
        columns: ['planId', 'countryId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'DeletedAccount',
        constraint: 'DeletedAccount_originalUserId_key',
        columns: ['originalUserId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Device',
        constraint: 'Device_deviceId_key',
        columns: ['deviceId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Employee',
        constraint: 'Employee_profileId_key',
        columns: ['profileId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Employee',
        constraint: 'Employee_socialSecurity_key',
        columns: ['socialSecurity'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Employee',
        constraint: 'Employee_workEmail_key',
        columns: ['workEmail'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'EmployeeInvitationToken',
        constraint: 'EmployeeInvitationToken_token_key',
        columns: ['token'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        constraint: 'EmployeeShiftLocationSettings_employeeShiftTemplateId_weekDayId',
        columns: ['employeeShiftTemplateId', 'weekDayId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'EmploymentStatus',
        constraint: 'EmploymentStatus_status_key',
        columns: ['status'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Holiday',
        constraint: 'Holiday_date_country_key',
        columns: ['date', 'country'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'HolidayTranslation',
        constraint: 'HolidayTranslation_holidayId_languageCode_key',
        columns: ['holidayId', 'languageCode'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Industry',
        constraint: 'Industry_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Invoice',
        constraint: 'Invoice_invoiceNumber_key',
        columns: ['invoiceNumber'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Invoice',
        constraint: 'Invoice_stripeInvoiceId_key',
        columns: ['stripeInvoiceId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'NotificationRecipient',
        constraint: 'NotificationRecipient_notificationId_recipientId_key',
        columns: ['notificationId', 'recipientId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'NotificationRecipient',
        constraint: 'NotificationRecipient_token_recipientId_key',
        columns: ['token', 'recipientId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'OnboardingState',
        constraint: 'OnboardingState_profileId_key',
        columns: ['profileId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PayScheduleHistory',
        constraint: 'PayScheduleHistory_payScheduleId_version_key',
        columns: ['payScheduleId', 'version'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Payment',
        constraint: 'Payment_referenceId_key',
        columns: ['referenceId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PaymentMethod',
        constraint: 'PaymentMethod_stripeCustomerId_fingerprint_key',
        columns: ['stripeCustomerId', 'fingerprint'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'ProfileShiftNotificationSettings',
        constraint: 'ProfileShiftNotificationSettings_profileId_key',
        columns: ['profileId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'RateLimit',
        constraint: 'rate_limit_ip_address_end_point',
        columns: ['ipAddress', 'endPoint'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Session',
        constraint: 'Session_sid_key',
        columns: ['sid'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'ShiftDayTemplate',
        constraint: 'ShiftDayTemplate_shiftTemplateId_weekdayId_version_key',
        columns: ['shiftTemplateId', 'weekdayId', 'version'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'StripeCustomer',
        constraint: 'StripeCustomer_branchId_key',
        columns: ['branchId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'StripeCustomer',
        constraint: 'StripeCustomer_customerId_key',
        columns: ['customerId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'SubscriptionPlan',
        constraint: 'SubscriptionPlan_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'SubscriptionUsage',
        constraint: 'SubscriptionUsage_subscriptionId_month_key',
        columns: ['subscriptionId', 'month'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Timezone',
        constraint: 'Timezone_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'TwoFactorConfirmation',
        constraint: 'TwoFactorConfirmation_userId_key',
        columns: ['userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'TwoFactorToken',
        constraint: 'TwoFactorToken_email_token_key',
        columns: ['email', 'token'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'TwoFactorToken',
        constraint: 'TwoFactorToken_token_key',
        columns: ['token'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_profileName_key',
        columns: ['profileName'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'UserEmail',
        constraint: 'UserEmail_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'UserEmail',
        constraint: 'UserEmail_userId_type_key',
        columns: ['userId', 'type'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'UserPreference',
        constraint: 'UserPreference_selectedProfileId_key',
        columns: ['selectedProfileId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'UserPreference',
        constraint: 'UserPreference_userId_key',
        columns: ['userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'VisitorConsent',
        constraint: 'VisitorConsent_visitorSessionId_key',
        columns: ['visitorSessionId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'VisitorGeo',
        constraint: 'VisitorGeo_ip_key',
        columns: ['ip'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Weekday',
        constraint: 'Weekday_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'bounces',
        constraint: 'bounces_sendId_key',
        columns: ['sendId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'campaign_lists',
        constraint: 'campaign_lists_campaignId_listId_key',
        columns: ['campaignId', 'listId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'clicks',
        constraint: 'clicks_sendId_key',
        columns: ['sendId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'contact_lists',
        constraint: 'contact_lists_contactId_listId_key',
        columns: ['contactId', 'listId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'contacts',
        constraint: 'contacts_email_userId_key',
        columns: ['email', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'mailing_lists',
        constraint: 'mailing_lists_name_userId_key',
        columns: ['name', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'opens',
        constraint: 'opens_sendId_key',
        columns: ['sendId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'sends',
        constraint: 'sends_contactId_campaignId_key',
        columns: ['contactId', 'campaignId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'templates',
        constraint: 'templates_name_userId_key',
        columns: ['name', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'unsubscribes',
        constraint: 'unsubscribes_sendId_key',
        columns: ['sendId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualBreak',
        index: 'ActualBreak_actualShiftId_idx_82e9a6b8',
        columns: ['actualShiftId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualBreak',
        index: 'ActualBreak_breakTemplateId_idx_cf8f2a34',
        columns: ['breakTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_branchHolidayId_idx_e5f7a432',
        columns: ['branchHolidayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_overTimeRuleId_idx_1fd6dd34',
        columns: ['overTimeRuleId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_payDataId_idx_ca119ff3',
        columns: ['payDataId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_payDateId_idx_efd8ff0f',
        columns: ['payDateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_profileId_idx_d9cdfcaf',
        columns: ['profileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShift',
        index: 'ActualShift_shiftTemplateDayId_idx_7b5dc6a6',
        columns: ['shiftTemplateDayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShiftLocation',
        index: 'ActualShiftLocation_actionType_idx_591ddff2',
        columns: ['actionType'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShiftLocation',
        index: 'ActualShiftLocation_actualShiftId_idx_82e9a6b8',
        columns: ['actualShiftId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShiftLocation',
        index: 'ActualShiftLocation_timestamp_idx_a2429bb8',
        columns: ['timestamp'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShiftManagerAction',
        index: 'ActualShiftManagerAction_actualShiftId_idx_82e9a6b8',
        columns: ['actualShiftId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActualShiftManagerAction',
        index: 'ActualShiftManagerAction_managerId_idx_f8369ba6',
        columns: ['managerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuditLog',
        index: 'AuditLog_action_createdAt_idx_a6d20b4b',
        columns: ['action', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuditLog',
        index: 'AuditLog_businessId_idx_ae0ed511',
        columns: ['businessId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuditLog',
        index: 'AuditLog_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuditLog',
        index: 'AuditLog_deviceId_idx_a7d461e8',
        columns: ['deviceId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuditLog',
        index: 'AuditLog_profileId_idx_d9cdfcaf',
        columns: ['profileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuditLog',
        index: 'AuditLog_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BillingAddress',
        index: 'BillingAddress_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BiometricLog',
        index: 'BiometricLog_actualShiftId_idx_82e9a6b8',
        columns: ['actualShiftId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BiometricLog',
        index: 'BiometricLog_employeeBiometricId_idx_25291536',
        columns: ['employeeBiometricId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BiometricLog',
        index: 'BiometricLog_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Branch',
        index: 'Branch_businessId_idx_ae0ed511',
        columns: ['businessId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Branch',
        index: 'Branch_businessId_name_idx_ddfea5db',
        columns: ['businessId', 'name'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Branch',
        index: 'Branch_countryCode_idx_479cc5a2',
        columns: ['countryCode'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Branch',
        index: 'Branch_isPrimary_idx_2ed7accb',
        columns: ['isPrimary'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Branch',
        index: 'Branch_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Branch',
        index: 'Branch_timezoneId_idx_81c26e7f',
        columns: ['timezoneId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchAddress',
        index: 'BranchAddress_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchAddress',
        index: 'BranchAddress_lat_lon_idx_8e2c4fd5',
        columns: ['lat', 'lon'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchAddress',
        index: 'BranchAddress_placeId_idx_918e92e1',
        columns: ['placeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchHoliday',
        index: 'BranchHoliday_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchHoliday',
        index: 'BranchHoliday_holidayId_idx_abb4ee5e',
        columns: ['holidayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchManager',
        index: 'BranchManager_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchManager',
        index: 'BranchManager_profileId_idx_d9cdfcaf',
        columns: ['profileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchManagerEmployee',
        index: 'BranchManagerEmployee_branchManagerId_idx_6a79190a',
        columns: ['branchManagerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchManagerEmployee',
        index: 'BranchManagerEmployee_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchWeekend',
        index: 'BranchWeekend_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BranchWeekend',
        index: 'BranchWeekend_weekDayId_idx_919ade02',
        columns: ['weekDayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusIpInfo',
        index: 'BusIpInfo_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Business',
        index: 'Business_countryCode_idx_479cc5a2',
        columns: ['countryCode'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Business',
        index: 'Business_currencyCode_idx_bb2a6aca',
        columns: ['currencyCode'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Business',
        index: 'Business_industryId_idx_8d9a9547',
        columns: ['industryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Business',
        index: 'Business_profileId_idx_d9cdfcaf',
        columns: ['profileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Business',
        index: 'Business_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusinessBusinessType',
        index: 'BusinessBusinessType_businessTypeId_idx_880a5d9d',
        columns: ['businessTypeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusinessLogo',
        index: 'BusinessLogo_businessId_idx_ae0ed511',
        columns: ['businessId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusinessLogo',
        index: 'BusinessLogo_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusinessSubscription',
        index: 'BusinessSubscription_currentPeriodEnd_idx_810e4bc6',
        columns: ['currentPeriodEnd'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusinessSubscription',
        index: 'BusinessSubscription_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'BusinessSubscription',
        index: 'BusinessSubscription_planId_idx_5b32079a',
        columns: ['planId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Country',
        index: 'Country_currencyCode_idx_bb2a6aca',
        columns: ['currencyCode'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Country',
        index: 'Country_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CountryPrice',
        index: 'CountryPrice_countryId_idx_27b43b27',
        columns: ['countryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CountryPrice',
        index: 'CountryPrice_planId_idx_5b32079a',
        columns: ['planId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CurrencyConfig',
        index: 'CurrencyConfig_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'DeletedAccount',
        index: 'DeletedAccount_scheduledPermanentDeletionAt_idx_e1077c69',
        columns: ['scheduledPermanentDeletionAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'DeletedAccount',
        index: 'DeletedAccount_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Device',
        index: 'Device_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Employee',
        index: 'Employee_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Employee',
        index: 'Employee_payScheduleId_idx_42d67859',
        columns: ['payScheduleId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeBiometric',
        index: 'EmployeeBiometric_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeDocument',
        index: 'EmployeeDocument_documentType_idx_e4b68595',
        columns: ['documentType'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeDocument',
        index: 'EmployeeDocument_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeDocument',
        index: 'EmployeeDocument_expiryDate_idx_3c770fb2',
        columns: ['expiryDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeDocument',
        index: 'EmployeeDocument_isVerified_idx_abf61aed',
        columns: ['isVerified'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        index: 'EmployeeEmploymentStatus_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        index: 'EmployeeEmploymentStatus_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        index: 'EmployeeEmploymentStatus_employmentStatusId_idx_db4e93a8',
        columns: ['employmentStatusId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeEmploymentType',
        index: 'EmployeeEmploymentType_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeInvitationToken',
        index: 'EmployeeInvitationToken_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeInvitationToken',
        index: 'EmployeeInvitationToken_managerId_idx_f8369ba6',
        columns: ['managerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeePayData',
        index: 'EmployeePayData_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        index: 'EmployeePayDataHistory_changedAt_idx_627a12db',
        columns: ['changedAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        index: 'EmployeePayDataHistory_effectiveDate_idx_bf4fc840',
        columns: ['effectiveDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        index: 'EmployeePayDataHistory_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        index: 'EmployeePayDataHistory_newPayScheduleId_idx_cb8e72ea',
        columns: ['newPayScheduleId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        index: 'EmployeePayDataHistory_payDataId_idx_ca119ff3',
        columns: ['payDataId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        index: 'EmployeeShiftLocationSettings_employeeShiftTemplateId__77cd9b8a',
        columns: ['employeeShiftTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        index: 'EmployeeShiftLocationSettings_weekDayId_idx_919ade02',
        columns: ['weekDayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        index: 'emp_shift_loc_type_day_idx_88bf1f55',
        columns: ['settingsLocationType', 'weekDayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftTemplate',
        index: 'EmployeeShiftTemplate_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftTemplate',
        index: 'EmployeeShiftTemplate_shiftTemplateId_idx_cb872dc7',
        columns: ['shiftTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftTemplateHistory',
        index: 'EmployeeShiftTemplateHistory_employeeShiftTemplateId_i_77cd9b8a',
        columns: ['employeeShiftTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EmployeeShiftTemplateHistory',
        index: 'EmployeeShiftTemplateHistory_managerId_idx_f8369ba6',
        columns: ['managerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Holiday',
        index: 'Holiday_country_idx_c3994778',
        columns: ['country'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Holiday',
        index: 'Holiday_date_idx_b4ca319c',
        columns: ['date'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Holiday',
        index: 'Holiday_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HolidayTranslation',
        index: 'HolidayTranslation_holidayId_idx_abb4ee5e',
        columns: ['holidayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'HolidayTranslation',
        index: 'HolidayTranslation_languageCode_idx_3f614602',
        columns: ['languageCode'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Incident',
        index: 'Incident_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Incident',
        index: 'Incident_severity_idx_5b070f41',
        columns: ['severity'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Incident',
        index: 'Incident_type_idx_b6b604ea',
        columns: ['type'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'InvitMyCompany',
        index: 'InvitMyCompany_ivitedBy_idx_d42ef0b2',
        columns: ['ivitedBy'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Invoice',
        index: 'Invoice_dueDate_idx_fb527616',
        columns: ['dueDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Invoice',
        index: 'Invoice_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Invoice',
        index: 'Invoice_subscriptionId_idx_edbe96bf',
        columns: ['subscriptionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'NotificationRecipient',
        index: 'NotificationRecipient_actionTaken_idx_47270d8d',
        columns: ['actionTaken'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'NotificationRecipient',
        index: 'NotificationRecipient_notificationId_idx_adfe2654',
        columns: ['notificationId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'NotificationRecipient',
        index: 'NotificationRecipient_recipientId_idx_c9527cf8',
        columns: ['recipientId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'OvertimeRule',
        index: 'OvertimeRule_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayDate',
        index: 'PayDate_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayDate',
        index: 'PayDate_endsOn_idx_e3aee019',
        columns: ['endsOn'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayDate',
        index: 'PayDate_payDataId_idx_ca119ff3',
        columns: ['payDataId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaySchedule',
        index: 'PaySchedule_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayScheduleHistory',
        index: 'PayScheduleHistory_changedByProfileId_idx_a6d3a305',
        columns: ['changedByProfileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayScheduleHistory',
        index: 'PayScheduleHistory_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayScheduleHistory',
        index: 'PayScheduleHistory_payScheduleId_idx_42d67859',
        columns: ['payScheduleId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payment',
        index: 'Payment_paymentMethodId_idx_7523d8d2',
        columns: ['paymentMethodId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payment',
        index: 'Payment_subscriptionId_idx_edbe96bf',
        columns: ['subscriptionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentMethod',
        index: 'PaymentMethod_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentMethod',
        index: 'PaymentMethod_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentMethod',
        index: 'PaymentMethod_isDefault_idx_2a24e9d7',
        columns: ['isDefault'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentMethod',
        index: 'PaymentMethod_paymentMethodId_idx_7523d8d2',
        columns: ['paymentMethodId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentMethod',
        index: 'PaymentMethod_stripeCustomerId_idx_3d2b56e5',
        columns: ['stripeCustomerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payroll',
        index: 'Payroll_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payroll',
        index: 'Payroll_payDateId_idx_efd8ff0f',
        columns: ['payDateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payroll',
        index: 'Payroll_paymentDate_idx_51c3a9f5',
        columns: ['paymentDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payroll',
        index: 'Payroll_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayrollBonus',
        index: 'PayrollBonus_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayrollBonus',
        index: 'PayrollBonus_payrollId_idx_e0ded75d',
        columns: ['payrollId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayrollBonus',
        index: 'PayrollBonus_type_idx_b6b604ea',
        columns: ['type'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayrollDeduction',
        index: 'PayrollDeduction_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayrollDeduction',
        index: 'PayrollDeduction_payrollId_idx_e0ded75d',
        columns: ['payrollId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayrollDeduction',
        index: 'PayrollDeduction_type_idx_b6b604ea',
        columns: ['type'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PerformanceGoal',
        index: 'PerformanceGoal_reviewId_idx_2f51da17',
        columns: ['reviewId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PerformanceReview',
        index: 'PerformanceReview_dueDate_idx_fb527616',
        columns: ['dueDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PerformanceReview',
        index: 'PerformanceReview_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PerformanceReview',
        index: 'PerformanceReview_reviewerId_idx_25a27b4e',
        columns: ['reviewerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PerformanceReview',
        index: 'PerformanceReview_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Profile',
        index: 'Profile_timezoneId_idx_81c26e7f',
        columns: ['timezoneId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Profile',
        index: 'Profile_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ProfileImage',
        index: 'ProfileImage_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ProfileImage',
        index: 'ProfileImage_profileId_idx_d9cdfcaf',
        columns: ['profileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicContact',
        index: 'PublicContact_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicContact',
        index: 'PublicContact_email_idx_46df9cad',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicContact',
        index: 'PublicContact_inquiryType_idx_db26a4ef',
        columns: ['inquiryType'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicContact',
        index: 'PublicContact_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicPageEvent',
        index: 'PublicPageEvent_country_idx_c3994778',
        columns: ['country'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicPageEvent',
        index: 'PublicPageEvent_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicPageEvent',
        index: 'PublicPageEvent_event_country_idx_455b34e6',
        columns: ['event', 'country'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicPageEvent',
        index: 'PublicPageEvent_event_idx_0e2c7e2f',
        columns: ['event'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicPageEvent',
        index: 'PublicPageEvent_source_idx_c937a07d',
        columns: ['source'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PublicPageEvent',
        index: 'PublicPageEvent_visitorSessionId_idx_98834cab',
        columns: ['visitorSessionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ReviewComment',
        index: 'ReviewComment_authorId_idx_e47547ed',
        columns: ['authorId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ReviewComment',
        index: 'ReviewComment_reviewId_idx_2f51da17',
        columns: ['reviewId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ReviewCompetency',
        index: 'ReviewCompetency_reviewId_idx_2f51da17',
        columns: ['reviewId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftAttendanceAction',
        index: 'ShiftAttendanceAction_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftAttendanceAction',
        index: 'ShiftAttendanceAction_shiftTemplateDayId_idx_7b5dc6a6',
        columns: ['shiftTemplateDayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftBreakTemplate',
        index: 'ShiftBreakTemplate_shiftDayTemplateId_idx_02aba5a4',
        columns: ['shiftDayTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftBreakTemplate',
        index: 'ShiftBreakTemplate_shiftDayTemplateId_isActive_idx_0805d5ec',
        columns: ['shiftDayTemplateId', 'isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftDayTemplate',
        index: 'ShiftDayTemplate_shiftTemplateId_idx_cb872dc7',
        columns: ['shiftTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftDayTemplate',
        index: 'ShiftDayTemplate_shiftTemplateId_isActive_idx_a2b4c422',
        columns: ['shiftTemplateId', 'isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftDayTemplate',
        index: 'ShiftDayTemplate_weekdayId_idx_e70efc04',
        columns: ['weekdayId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftEditBreakDispute',
        index: 'ShiftEditBreakDispute_shiftEditId_editStatus_idx_77b3a423',
        columns: ['shiftEditId', 'editStatus'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftEditBreakDispute',
        index: 'ShiftEditBreakDispute_shiftEditId_idx_3ad421a1',
        columns: ['shiftEditId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftEditRequest',
        index: 'ShiftEditRequest_actualShiftId_editStatus_idx_d7fd22cf',
        columns: ['actualShiftId', 'editStatus'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftEditRequest',
        index: 'ShiftEditRequest_actualShiftId_idx_82e9a6b8',
        columns: ['actualShiftId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftEditRequest',
        index: 'ShiftEditRequest_initiatedByProfileId_idx_42c25540',
        columns: ['initiatedByProfileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftEditRequest',
        index: 'ShiftEditRequest_resolvedById_idx_fc75edc7',
        columns: ['resolvedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftOverrides',
        index: 'ShiftOverrides_shiftTemplateId_idx_cb872dc7',
        columns: ['shiftTemplateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftTemplate',
        index: 'ShiftTemplate_branchId_idx_d04da5bb',
        columns: ['branchId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ShiftTemplate',
        index: 'ShiftTemplate_isActive_idx_77fe3ba1',
        columns: ['isActive'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'StripeCustomer',
        index: 'StripeCustomer_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'SubscriptionUsage',
        index: 'SubscriptionUsage_subscriptionId_idx_edbe96bf',
        columns: ['subscriptionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TimeOffAttachment',
        index: 'TimeOffAttachment_requestId_idx_fd667f92',
        columns: ['requestId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TimeOffRequest',
        index: 'TimeOffRequest_employeeId_idx_087dd4a6',
        columns: ['employeeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TimeOffRequest',
        index: 'TimeOffRequest_endDate_idx_4a9a40fb',
        columns: ['endDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TimeOffRequest',
        index: 'TimeOffRequest_startDate_idx_9ce08316',
        columns: ['startDate'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TimeOffRequest',
        index: 'TimeOffRequest_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'TimeOffRequest',
        index: 'TimeOffRequest_type_idx_b6b604ea',
        columns: ['type'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'UserContact',
        index: 'UserContact_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'UserContact',
        index: 'UserContact_inquiryType_idx_db26a4ef',
        columns: ['inquiryType'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'UserContact',
        index: 'UserContact_profileId_idx_d9cdfcaf',
        columns: ['profileId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'UserContact',
        index: 'UserContact_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'UserContact',
        index: 'UserContact_urgency_idx_f0e8cfdf',
        columns: ['urgency'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'UserEmail',
        index: 'UserEmail_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'VisitorConsent',
        index: 'VisitorConsent_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'VisitorGeo',
        index: 'VisitorGeo_country_idx_c3994778',
        columns: ['country'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'bounces',
        index: 'bounces_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'bounces',
        index: 'bounces_contactId_idx_ec98db2a',
        columns: ['contactId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'bounces',
        index: 'bounces_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'campaign_lists',
        index: 'campaign_lists_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'campaign_lists',
        index: 'campaign_lists_listId_idx_0033d367',
        columns: ['listId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'campaigns',
        index: 'campaigns_templateId_idx_19e0d972',
        columns: ['templateId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'campaigns',
        index: 'campaigns_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'campaigns',
        index: 'campaigns_userId_status_idx_e4a128ba',
        columns: ['userId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'clicks',
        index: 'clicks_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'clicks',
        index: 'clicks_contactId_idx_ec98db2a',
        columns: ['contactId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'clicks',
        index: 'clicks_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'contact_lists',
        index: 'contact_lists_contactId_idx_ec98db2a',
        columns: ['contactId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'contact_lists',
        index: 'contact_lists_listId_idx_0033d367',
        columns: ['listId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'contacts',
        index: 'contacts_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'mailing_lists',
        index: 'mailing_lists_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'opens',
        index: 'opens_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'opens',
        index: 'opens_contactId_idx_ec98db2a',
        columns: ['contactId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'opens',
        index: 'opens_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sends',
        index: 'sends_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sends',
        index: 'sends_campaignId_status_idx_8403b4ac',
        columns: ['campaignId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sends',
        index: 'sends_contactId_idx_ec98db2a',
        columns: ['contactId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sends',
        index: 'sends_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'templates',
        index: 'templates_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'unsubscribes',
        index: 'unsubscribes_campaignId_idx_3aacd648',
        columns: ['campaignId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'unsubscribes',
        index: 'unsubscribes_contactId_idx_ec98db2a',
        columns: ['contactId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'unsubscribes',
        index: 'unsubscribes_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualBreak',
        foreignKey: {
          name: 'ActualBreak_actualShiftId_fkey',
          columns: ['actualShiftId'],
          references: { schema: 'public', table: 'ActualShift', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualBreak',
        foreignKey: {
          name: 'ActualBreak_breakTemplateId_fkey',
          columns: ['breakTemplateId'],
          references: { schema: 'public', table: 'ShiftBreakTemplate', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_branchHolidayId_fkey',
          columns: ['branchHolidayId'],
          references: { schema: 'public', table: 'BranchHoliday', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_overTimeRuleId_fkey',
          columns: ['overTimeRuleId'],
          references: { schema: 'public', table: 'OvertimeRule', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_payDataId_fkey',
          columns: ['payDataId'],
          references: { schema: 'public', table: 'EmployeePayData', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_payDateId_fkey',
          columns: ['payDateId'],
          references: { schema: 'public', table: 'PayDate', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShift',
        foreignKey: {
          name: 'ActualShift_shiftTemplateDayId_fkey',
          columns: ['shiftTemplateDayId'],
          references: { schema: 'public', table: 'ShiftDayTemplate', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShiftLocation',
        foreignKey: {
          name: 'ActualShiftLocation_actualShiftId_fkey',
          columns: ['actualShiftId'],
          references: { schema: 'public', table: 'ActualShift', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActualShiftManagerAction',
        foreignKey: {
          name: 'ActualShiftManagerAction_actualShiftId_fkey',
          columns: ['actualShiftId'],
          references: { schema: 'public', table: 'ActualShift', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AuditLog',
        foreignKey: {
          name: 'AuditLog_businessId_fkey',
          columns: ['businessId'],
          references: { schema: 'public', table: 'Business', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AuditLog',
        foreignKey: {
          name: 'AuditLog_deviceId_fkey',
          columns: ['deviceId'],
          references: { schema: 'public', table: 'Device', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AuditLog',
        foreignKey: {
          name: 'AuditLog_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AuditLog',
        foreignKey: {
          name: 'AuditLog_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BillingAddress',
        foreignKey: {
          name: 'BillingAddress_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BiometricLog',
        foreignKey: {
          name: 'BiometricLog_actualShiftId_fkey',
          columns: ['actualShiftId'],
          references: { schema: 'public', table: 'ActualShift', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BiometricLog',
        foreignKey: {
          name: 'BiometricLog_employeeBiometricId_fkey',
          columns: ['employeeBiometricId'],
          references: { schema: 'public', table: 'EmployeeBiometric', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BiometricLog',
        foreignKey: {
          name: 'BiometricLog_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Branch',
        foreignKey: {
          name: 'Branch_businessId_fkey',
          columns: ['businessId'],
          references: { schema: 'public', table: 'Business', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Branch',
        foreignKey: {
          name: 'Branch_countryCode_fkey',
          columns: ['countryCode'],
          references: { schema: 'public', table: 'Country', columns: ['code'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Branch',
        foreignKey: {
          name: 'Branch_timezoneId_fkey',
          columns: ['timezoneId'],
          references: { schema: 'public', table: 'Timezone', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchAddress',
        foreignKey: {
          name: 'BranchAddress_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchHoliday',
        foreignKey: {
          name: 'BranchHoliday_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchHoliday',
        foreignKey: {
          name: 'BranchHoliday_holidayId_fkey',
          columns: ['holidayId'],
          references: { schema: 'public', table: 'Holiday', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchManager',
        foreignKey: {
          name: 'BranchManager_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchManager',
        foreignKey: {
          name: 'BranchManager_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchManagerEmployee',
        foreignKey: {
          name: 'BranchManagerEmployee_branchManagerId_fkey',
          columns: ['branchManagerId'],
          references: { schema: 'public', table: 'BranchManager', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchManagerEmployee',
        foreignKey: {
          name: 'BranchManagerEmployee_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchWeekend',
        foreignKey: {
          name: 'BranchWeekend_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BranchWeekend',
        foreignKey: {
          name: 'BranchWeekend_weekDayId_fkey',
          columns: ['weekDayId'],
          references: { schema: 'public', table: 'Weekday', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BusIpInfo',
        foreignKey: {
          name: 'BusIpInfo_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Business',
        foreignKey: {
          name: 'Business_countryCode_fkey',
          columns: ['countryCode'],
          references: { schema: 'public', table: 'Country', columns: ['code'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Business',
        foreignKey: {
          name: 'Business_currencyCode_fkey',
          columns: ['currencyCode'],
          references: { schema: 'public', table: 'CurrencyConfig', columns: ['code'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Business',
        foreignKey: {
          name: 'Business_industryId_fkey',
          columns: ['industryId'],
          references: { schema: 'public', table: 'Industry', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Business',
        foreignKey: {
          name: 'Business_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Business',
        foreignKey: {
          name: 'Business_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BusinessBusinessType',
        foreignKey: {
          name: 'BusinessBusinessType_businessTypeId_fkey',
          columns: ['businessTypeId'],
          references: { schema: 'public', table: 'BusinessType', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BusinessBusinessType',
        foreignKey: {
          name: 'BusinessBusinessType_businessId_fkey',
          columns: ['businessId'],
          references: { schema: 'public', table: 'Business', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BusinessLogo',
        foreignKey: {
          name: 'BusinessLogo_businessId_fkey',
          columns: ['businessId'],
          references: { schema: 'public', table: 'Business', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BusinessSubscription',
        foreignKey: {
          name: 'BusinessSubscription_planId_fkey',
          columns: ['planId'],
          references: { schema: 'public', table: 'SubscriptionPlan', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'BusinessSubscription',
        foreignKey: {
          name: 'BusinessSubscription_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Country',
        foreignKey: {
          name: 'Country_currencyCode_fkey',
          columns: ['currencyCode'],
          references: { schema: 'public', table: 'CurrencyConfig', columns: ['code'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'CountryPrice',
        foreignKey: {
          name: 'CountryPrice_countryId_fkey',
          columns: ['countryId'],
          references: { schema: 'public', table: 'Country', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'CountryPrice',
        foreignKey: {
          name: 'CountryPrice_planId_fkey',
          columns: ['planId'],
          references: { schema: 'public', table: 'SubscriptionPlan', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'DeletedAccount',
        foreignKey: {
          name: 'DeletedAccount_originalUserId_fkey',
          columns: ['originalUserId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Device',
        foreignKey: {
          name: 'Device_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Employee',
        foreignKey: {
          name: 'Employee_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Employee',
        foreignKey: {
          name: 'Employee_payScheduleId_fkey',
          columns: ['payScheduleId'],
          references: { schema: 'public', table: 'PaySchedule', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Employee',
        foreignKey: {
          name: 'Employee_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeBiometric',
        foreignKey: {
          name: 'EmployeeBiometric_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeDocument',
        foreignKey: {
          name: 'EmployeeDocument_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        foreignKey: {
          name: 'EmployeeEmploymentStatus_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        foreignKey: {
          name: 'EmployeeEmploymentStatus_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeEmploymentStatus',
        foreignKey: {
          name: 'EmployeeEmploymentStatus_employmentStatusId_fkey',
          columns: ['employmentStatusId'],
          references: { schema: 'public', table: 'EmploymentStatus', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeEmploymentType',
        foreignKey: {
          name: 'EmployeeEmploymentType_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeInvitationToken',
        foreignKey: {
          name: 'EmployeeInvitationToken_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeInvitationToken',
        foreignKey: {
          name: 'EmployeeInvitationToken_managerId_fkey',
          columns: ['managerId'],
          references: { schema: 'public', table: 'BranchManager', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeePayData',
        foreignKey: {
          name: 'EmployeePayData_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        foreignKey: {
          name: 'EmployeePayDataHistory_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        foreignKey: {
          name: 'EmployeePayDataHistory_newPayScheduleId_fkey',
          columns: ['newPayScheduleId'],
          references: { schema: 'public', table: 'PaySchedule', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeePayDataHistory',
        foreignKey: {
          name: 'EmployeePayDataHistory_payDataId_fkey',
          columns: ['payDataId'],
          references: { schema: 'public', table: 'EmployeePayData', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        foreignKey: {
          name: 'EmployeeShiftLocationSettings_employeeShiftTemplateId_fkey',
          columns: ['employeeShiftTemplateId'],
          references: { schema: 'public', table: 'EmployeeShiftTemplate', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeShiftLocationSettings',
        foreignKey: {
          name: 'EmployeeShiftLocationSettings_weekDayId_fkey',
          columns: ['weekDayId'],
          references: { schema: 'public', table: 'Weekday', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeShiftTemplate',
        foreignKey: {
          name: 'EmployeeShiftTemplate_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeShiftTemplate',
        foreignKey: {
          name: 'EmployeeShiftTemplate_shiftTemplateId_fkey',
          columns: ['shiftTemplateId'],
          references: { schema: 'public', table: 'ShiftTemplate', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeShiftTemplateHistory',
        foreignKey: {
          name: 'EmployeeShiftTemplateHistory_employeeShiftTemplateId_fkey',
          columns: ['employeeShiftTemplateId'],
          references: { schema: 'public', table: 'EmployeeShiftTemplate', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EmployeeShiftTemplateHistory',
        foreignKey: {
          name: 'EmployeeShiftTemplateHistory_managerId_fkey',
          columns: ['managerId'],
          references: { schema: 'public', table: 'BranchManager', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'HolidayTranslation',
        foreignKey: {
          name: 'HolidayTranslation_holidayId_fkey',
          columns: ['holidayId'],
          references: { schema: 'public', table: 'Holiday', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Incident',
        foreignKey: {
          name: 'Incident_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'InvitMyCompany',
        foreignKey: {
          name: 'InvitMyCompany_ivitedBy_fkey',
          columns: ['ivitedBy'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Invoice',
        foreignKey: {
          name: 'Invoice_subscriptionId_fkey',
          columns: ['subscriptionId'],
          references: { schema: 'public', table: 'BusinessSubscription', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'NotificationRecipient',
        foreignKey: {
          name: 'NotificationRecipient_notificationId_fkey',
          columns: ['notificationId'],
          references: { schema: 'public', table: 'Notification', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'NotificationRecipient',
        foreignKey: {
          name: 'NotificationRecipient_recipientId_fkey',
          columns: ['recipientId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'OnboardingState',
        foreignKey: {
          name: 'OnboardingState_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'OvertimeRule',
        foreignKey: {
          name: 'OvertimeRule_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayDate',
        foreignKey: {
          name: 'PayDate_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayDate',
        foreignKey: {
          name: 'PayDate_payDataId_fkey',
          columns: ['payDataId'],
          references: { schema: 'public', table: 'EmployeePayData', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PaySchedule',
        foreignKey: {
          name: 'PaySchedule_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayScheduleHistory',
        foreignKey: {
          name: 'PayScheduleHistory_changedByProfileId_fkey',
          columns: ['changedByProfileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayScheduleHistory',
        foreignKey: {
          name: 'PayScheduleHistory_payScheduleId_fkey',
          columns: ['payScheduleId'],
          references: { schema: 'public', table: 'PaySchedule', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Payment',
        foreignKey: {
          name: 'Payment_paymentMethodId_fkey',
          columns: ['paymentMethodId'],
          references: { schema: 'public', table: 'PaymentMethod', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Payment',
        foreignKey: {
          name: 'Payment_subscriptionId_fkey',
          columns: ['subscriptionId'],
          references: { schema: 'public', table: 'BusinessSubscription', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PaymentMethod',
        foreignKey: {
          name: 'PaymentMethod_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PaymentMethod',
        foreignKey: {
          name: 'PaymentMethod_stripeCustomerId_fkey',
          columns: ['stripeCustomerId'],
          references: { schema: 'public', table: 'StripeCustomer', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Payroll',
        foreignKey: {
          name: 'Payroll_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Payroll',
        foreignKey: {
          name: 'Payroll_payDateId_fkey',
          columns: ['payDateId'],
          references: { schema: 'public', table: 'PayDate', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayrollBonus',
        foreignKey: {
          name: 'PayrollBonus_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayrollBonus',
        foreignKey: {
          name: 'PayrollBonus_payrollId_fkey',
          columns: ['payrollId'],
          references: { schema: 'public', table: 'Payroll', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayrollDeduction',
        foreignKey: {
          name: 'PayrollDeduction_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayrollDeduction',
        foreignKey: {
          name: 'PayrollDeduction_payrollId_fkey',
          columns: ['payrollId'],
          references: { schema: 'public', table: 'Payroll', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PerformanceGoal',
        foreignKey: {
          name: 'PerformanceGoal_reviewId_fkey',
          columns: ['reviewId'],
          references: { schema: 'public', table: 'PerformanceReview', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PerformanceReview',
        foreignKey: {
          name: 'PerformanceReview_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PerformanceReview',
        foreignKey: {
          name: 'PerformanceReview_reviewerId_fkey',
          columns: ['reviewerId'],
          references: { schema: 'public', table: 'BranchManager', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Profile',
        foreignKey: {
          name: 'Profile_timezoneId_fkey',
          columns: ['timezoneId'],
          references: { schema: 'public', table: 'Timezone', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Profile',
        foreignKey: {
          name: 'Profile_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ProfileImage',
        foreignKey: {
          name: 'ProfileImage_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ProfileShiftNotificationSettings',
        foreignKey: {
          name: 'ProfileShiftNotificationSettings_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PublicPageEvent',
        foreignKey: {
          name: 'PublicPageEvent_visitorSessionId_fkey',
          columns: ['visitorSessionId'],
          references: { schema: 'public', table: 'VisitorConsent', columns: ['visitorSessionId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ReviewComment',
        foreignKey: {
          name: 'ReviewComment_authorId_fkey',
          columns: ['authorId'],
          references: { schema: 'public', table: 'BranchManager', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ReviewComment',
        foreignKey: {
          name: 'ReviewComment_reviewId_fkey',
          columns: ['reviewId'],
          references: { schema: 'public', table: 'PerformanceReview', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ReviewCompetency',
        foreignKey: {
          name: 'ReviewCompetency_reviewId_fkey',
          columns: ['reviewId'],
          references: { schema: 'public', table: 'PerformanceReview', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftAttendanceAction',
        foreignKey: {
          name: 'ShiftAttendanceAction_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftAttendanceAction',
        foreignKey: {
          name: 'ShiftAttendanceAction_shiftTemplateDayId_fkey',
          columns: ['shiftTemplateDayId'],
          references: { schema: 'public', table: 'ShiftDayTemplate', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftBreakTemplate',
        foreignKey: {
          name: 'ShiftBreakTemplate_shiftDayTemplateId_fkey',
          columns: ['shiftDayTemplateId'],
          references: { schema: 'public', table: 'ShiftDayTemplate', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftDayTemplate',
        foreignKey: {
          name: 'ShiftDayTemplate_shiftTemplateId_fkey',
          columns: ['shiftTemplateId'],
          references: { schema: 'public', table: 'ShiftTemplate', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftDayTemplate',
        foreignKey: {
          name: 'ShiftDayTemplate_weekdayId_fkey',
          columns: ['weekdayId'],
          references: { schema: 'public', table: 'Weekday', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftEditBreakDispute',
        foreignKey: {
          name: 'ShiftEditBreakDispute_shiftEditId_fkey',
          columns: ['shiftEditId'],
          references: { schema: 'public', table: 'ShiftEditRequest', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftEditRequest',
        foreignKey: {
          name: 'ShiftEditRequest_actualShiftId_fkey',
          columns: ['actualShiftId'],
          references: { schema: 'public', table: 'ActualShift', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftEditRequest',
        foreignKey: {
          name: 'ShiftEditRequest_initiatedByProfileId_fkey',
          columns: ['initiatedByProfileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftEditRequest',
        foreignKey: {
          name: 'ShiftEditRequest_resolvedById_fkey',
          columns: ['resolvedById'],
          references: { schema: 'public', table: 'BranchManager', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftOverrides',
        foreignKey: {
          name: 'ShiftOverrides_shiftTemplateId_fkey',
          columns: ['shiftTemplateId'],
          references: { schema: 'public', table: 'ShiftTemplate', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ShiftTemplate',
        foreignKey: {
          name: 'ShiftTemplate_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'StripeCustomer',
        foreignKey: {
          name: 'StripeCustomer_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'StripeCustomer',
        foreignKey: {
          name: 'StripeCustomer_branchId_fkey',
          columns: ['branchId'],
          references: { schema: 'public', table: 'Branch', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'SubscriptionUsage',
        foreignKey: {
          name: 'SubscriptionUsage_subscriptionId_fkey',
          columns: ['subscriptionId'],
          references: { schema: 'public', table: 'BusinessSubscription', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TimeOffAttachment',
        foreignKey: {
          name: 'TimeOffAttachment_requestId_fkey',
          columns: ['requestId'],
          references: { schema: 'public', table: 'TimeOffRequest', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TimeOffRequest',
        foreignKey: {
          name: 'TimeOffRequest_employeeId_fkey',
          columns: ['employeeId'],
          references: { schema: 'public', table: 'Employee', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'TwoFactorConfirmation',
        foreignKey: {
          name: 'TwoFactorConfirmation_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'UserContact',
        foreignKey: {
          name: 'UserContact_profileId_fkey',
          columns: ['profileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'UserEmail',
        foreignKey: {
          name: 'UserEmail_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'UserPreference',
        foreignKey: {
          name: 'UserPreference_selectedProfileId_fkey',
          columns: ['selectedProfileId'],
          references: { schema: 'public', table: 'Profile', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'UserPreference',
        foreignKey: {
          name: 'UserPreference_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'bounces',
        foreignKey: {
          name: 'bounces_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'campaigns', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'bounces',
        foreignKey: {
          name: 'bounces_contactId_fkey',
          columns: ['contactId'],
          references: { schema: 'public', table: 'contacts', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'bounces',
        foreignKey: {
          name: 'bounces_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'bounces',
        foreignKey: {
          name: 'bounces_sendId_fkey',
          columns: ['sendId'],
          references: { schema: 'public', table: 'sends', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'campaign_lists',
        foreignKey: {
          name: 'campaign_lists_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'campaigns', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'campaign_lists',
        foreignKey: {
          name: 'campaign_lists_listId_fkey',
          columns: ['listId'],
          references: { schema: 'public', table: 'mailing_lists', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'campaigns',
        foreignKey: {
          name: 'campaigns_templateId_fkey',
          columns: ['templateId'],
          references: { schema: 'public', table: 'templates', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'campaigns',
        foreignKey: {
          name: 'campaigns_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'clicks',
        foreignKey: {
          name: 'clicks_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'campaigns', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'clicks',
        foreignKey: {
          name: 'clicks_contactId_fkey',
          columns: ['contactId'],
          references: { schema: 'public', table: 'contacts', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'clicks',
        foreignKey: {
          name: 'clicks_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'clicks',
        foreignKey: {
          name: 'clicks_sendId_fkey',
          columns: ['sendId'],
          references: { schema: 'public', table: 'sends', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'contact_lists',
        foreignKey: {
          name: 'contact_lists_contactId_fkey',
          columns: ['contactId'],
          references: { schema: 'public', table: 'contacts', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'contact_lists',
        foreignKey: {
          name: 'contact_lists_listId_fkey',
          columns: ['listId'],
          references: { schema: 'public', table: 'mailing_lists', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'contacts',
        foreignKey: {
          name: 'contacts_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'mailing_lists',
        foreignKey: {
          name: 'mailing_lists_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'opens',
        foreignKey: {
          name: 'opens_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'campaigns', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'opens',
        foreignKey: {
          name: 'opens_contactId_fkey',
          columns: ['contactId'],
          references: { schema: 'public', table: 'contacts', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'opens',
        foreignKey: {
          name: 'opens_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'opens',
        foreignKey: {
          name: 'opens_sendId_fkey',
          columns: ['sendId'],
          references: { schema: 'public', table: 'sends', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sends',
        foreignKey: {
          name: 'sends_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'campaigns', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sends',
        foreignKey: {
          name: 'sends_contactId_fkey',
          columns: ['contactId'],
          references: { schema: 'public', table: 'contacts', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sends',
        foreignKey: {
          name: 'sends_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'templates',
        foreignKey: {
          name: 'templates_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'unsubscribes',
        foreignKey: {
          name: 'unsubscribes_campaignId_fkey',
          columns: ['campaignId'],
          references: { schema: 'public', table: 'campaigns', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'unsubscribes',
        foreignKey: {
          name: 'unsubscribes_contactId_fkey',
          columns: ['contactId'],
          references: { schema: 'public', table: 'contacts', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'unsubscribes',
        foreignKey: {
          name: 'unsubscribes_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'unsubscribes',
        foreignKey: {
          name: 'unsubscribes_sendId_fkey',
          columns: ['sendId'],
          references: { schema: 'public', table: 'sends', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
