import { z } from 'zod';

// 1. Standard TypeScript Enum (This is your single source of truth)
export enum CountryCode {
  AE = 'AE', AF = 'AF', AO = 'AO', AR = 'AR', AT = 'AT', AU = 'AU', BD = 'BD', BE = 'BE', BF = 'BF', BG = 'BG', 
  BH = 'BH', BI = 'BI', BJ = 'BJ', BM = 'BM', BO = 'BO', BR = 'BR', BS = 'BS', BW = 'BW', BY = 'BY', BZ = 'BZ',
  CA = 'CA', CF = 'CF', CG = 'CG', CH = 'CH', CI = 'CI', CL = 'CL', CM = 'CM', CN = 'CN', CO = 'CO', CR = 'CR', 
  CU = 'CU', CY = 'CY', CZ = 'CZ', DE = 'DE', DJ = 'DJ', DK = 'DK', DO = 'DO', DZ = 'DZ', EC = 'EC', EE = 'EE',
  EG = 'EG', ER = 'ER', ES = 'ES', ET = 'ET', FI = 'FI', FJ = 'FJ', FM = 'FM', FR = 'FR', GA = 'GA', GB = 'GB', 
  GE = 'GE', GH = 'GH', GN = 'GN', GQ = 'GQ', GR = 'GR', GT = 'GT', GY = 'GY', HK = 'HK', HN = 'HN', HR = 'HR',
  HT = 'HT', HU = 'HU', ID = 'ID', IE = 'IE', IL = 'IL', IN = 'IN', IQ = 'IQ', IR = 'IR', IS = 'IS', IT = 'IT', 
  JM = 'JM', JO = 'JO', JP = 'JP', KE = 'KE', KG = 'KG', KH = 'KH', KI = 'KI', KR = 'KR', KW = 'KW', KZ = 'KZ',
  LA = 'LA', LB = 'LB', LK = 'LK', LS = 'LS', LT = 'LT', LU = 'LU', LV = 'LV', LY = 'LY', MA = 'MA', MD = 'MD', 
  MG = 'MG', MH = 'MH', MK = 'MK', ML = 'ML', MM = 'MM', MN = 'MN', MR = 'MR', MT = 'MT', MU = 'MU', MW = 'MW',
  MX = 'MX', MY = 'MY', MZ = 'MZ', NA = 'NA', NC = 'NC', NE = 'NE', NG = 'NG', NI = 'NI', NL = 'NL', NO = 'NO', 
  NP = 'NP', NZ = 'NZ', OM = 'OM', PA = 'PA', PE = 'PE', PF = 'PF', PG = 'PG', PH = 'PH', PK = 'PK', PL = 'PL',
  PS = 'PS', PT = 'PT', PY = 'PY', QA = 'QA', RO = 'RO', RS = 'RS', RU = 'RU', RW = 'RW', SA = 'SA', SB = 'SB', 
  SC = 'SC', SD = 'SD', SE = 'SE', SG = 'SG', SI = 'SI', SK = 'SK', SN = 'SN', SR = 'SR', SS = 'SS', SV = 'SV',
  SY = 'SY', SZ = 'SZ', TD = 'TD', TG = 'TG', TH = 'TH', TJ = 'TJ', TM = 'TM', TN = 'TN', TO = 'TO', TR = 'TR', 
  TT = 'TT', TV = 'TV', TW = 'TW', TZ = 'TZ', UA = 'UA', UG = 'UG', US = 'US', UY = 'UY', UZ = 'UZ', VE = 'VE',
  VN = 'VN', VU = 'VU', WS = 'WS', YE = 'YE', ZA = 'ZA', ZM = 'ZM', ZW = 'ZW'
}

export enum Currency {
  // A
  AED = 'AED',
  AFN = 'AFN',
  ALL = 'ALL',
  AMD = 'AMD',
  ANG = 'ANG',
  AOA = 'AOA',
  ARS = 'ARS',
  AUD = 'AUD',
  AWG = 'AWG',
  AZN = 'AZN',

  // B
  BAM = 'BAM',
  BBD = 'BBD',
  BDT = 'BDT',
  BGN = 'BGN',
  BHD = 'BHD',
  BIF = 'BIF',
  BMD = 'BMD',
  BND = 'BND',
  BOB = 'BOB',
  BOV = 'BOV',
  BRL = 'BRL',
  BSD = 'BSD',
  BTN = 'BTN',
  BWP = 'BWP',
  BYN = 'BYN',
  BYR = 'BYR',
  BZD = 'BZD',

  // C
  CAD = 'CAD',
  CDF = 'CDF',
  CHE = 'CHE',
  CHF = 'CHF',
  CHW = 'CHW',
  CLF = 'CLF',
  CLP = 'CLP',
  CNY = 'CNY',
  COP = 'COP',
  COU = 'COU',
  CRC = 'CRC',
  CUC = 'CUC',
  CUP = 'CUP',
  CVE = 'CVE',
  CZK = 'CZK',

  // D
  DJF = 'DJF',
  DKK = 'DKK',
  DOP = 'DOP',
  DZD = 'DZD',

  // E
  EGP = 'EGP',
  ERN = 'ERN',
  ETB = 'ETB',
  EUR = 'EUR',

  // F
  FJD = 'FJD',
  FKP = 'FKP',

  // G
  GBP = 'GBP',
  GEL = 'GEL',
  GHS = 'GHS',
  GIP = 'GIP',
  GMD = 'GMD',
  GNF = 'GNF',
  GTQ = 'GTQ',
  GYD = 'GYD',

  // H
  HKD = 'HKD',
  HNL = 'HNL',
  HRK = 'HRK',
  HTG = 'HTG',
  HUF = 'HUF',

  // I
  IDR = 'IDR',
  ILS = 'ILS',
  INR = 'INR',
  IQD = 'IQD',
  IRR = 'IRR',
  ISK = 'ISK',

  // J
  JMD = 'JMD',
  JOD = 'JOD',
  JPY = 'JPY',

  // K
  KES = 'KES',
  KGS = 'KGS',
  KHR = 'KHR',
  KMF = 'KMF',
  KPW = 'KPW',
  KRW = 'KRW',
  KWD = 'KWD',
  KYD = 'KYD',
  KZT = 'KZT',

  // L
  LAK = 'LAK',
  LBP = 'LBP',
  LKR = 'LKR',
  LRD = 'LRD',
  LSL = 'LSL',
  LYD = 'LYD',

  // M
  MAD = 'MAD',
  MDL = 'MDL',
  MGA = 'MGA',
  MKD = 'MKD',
  MMK = 'MMK',
  MNT = 'MNT',
  MOP = 'MOP',
  MRU = 'MRU',
  MUR = 'MUR',
  MVR = 'MVR',
  MWK = 'MWK',
  MXN = 'MXN',
  MXV = 'MXV',
  MYR = 'MYR',
  MZN = 'MZN',

  // N
  NAD = 'NAD',
  NGN = 'NGN',
  NIO = 'NIO',
  NOK = 'NOK',
  NPR = 'NPR',
  NZD = 'NZD',

  // O
  OMR = 'OMR',

  // P
  PAB = 'PAB',
  PEN = 'PEN',
  PGK = 'PGK',
  PHP = 'PHP',
  PKR = 'PKR',
  PLN = 'PLN',
  PYG = 'PYG',

  // Q
  QAR = 'QAR',

  // R
  RON = 'RON',
  RSD = 'RSD',
  RUB = 'RUB',
  RWF = 'RWF',

  // S
  SAR = 'SAR',
  SBD = 'SBD',
  SCR = 'SCR',
  SDG = 'SDG',
  SEK = 'SEK',
  SGD = 'SGD',
  SHP = 'SHP',
  SLE = 'SLE',
  SLL = 'SLL',
  SOS = 'SOS',
  SRD = 'SRD',
  SSP = 'SSP',
  STN = 'STN',
  SVC = 'SVC',
  SYP = 'SYP',
  SZL = 'SZL',

  // T
  THB = 'THB',
  TJS = 'TJS',
  TMT = 'TMT',
  TND = 'TND',
  TOP = 'TOP',
  TRY = 'TRY',
  TTD = 'TTD',
  TWD = 'TWD',
  TZS = 'TZS',

  // U
  UAH = 'UAH',
  UGX = 'UGX',
  USD = 'USD',
  USN = 'USN',
  UYI = 'UYI',
  UYU = 'UYU',
  UYW = 'UYW',
  UZS = 'UZS',

  // V
  VED = 'VED',
  VES = 'VES',
  VND = 'VND',
  VUV = 'VUV',

  // W
  WST = 'WST',

  // X
  XAF = 'XAF',
  XAG = 'XAG',
  XAU = 'XAU',
  XBA = 'XBA',
  XBB = 'XBB',
  XBC = 'XBC',
  XBD = 'XBD',
  XCD = 'XCD',
  XDR = 'XDR',
  XOF = 'XOF',
  XPD = 'XPD',
  XPF = 'XPF',
  XPT = 'XPT',
  XSU = 'XSU',
  XTS = 'XTS',
  XUA = 'XUA',
  XXX = 'XXX',

  // Y
  YER = 'YER',

  // Z
  ZAR = 'ZAR',
  ZMW = 'ZMW',
  ZWL = 'ZWL',
}
// 2. Zod Schemas (If you need to validate incoming API data)
export const CountryCodeEnum = z.nativeEnum(CountryCode);
export const CurrencyEnum = z.nativeEnum(Currency);