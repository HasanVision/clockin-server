// import { getPrisma } from 'src/db/prisma.service';

// export interface CurrencyInfo {
//   code: string;
//   symbol: string;
//   name: string;
//   precision: number;
//   locale: string;
// }

// export interface CurrencyResult {
//   currency: CurrencyInfo | null;
// }

// /**
//  * Get currency from business by business ID
//  */
// export async function getBusinessCurrency(businessId: string): Promise<CurrencyInfo | null> {
//   const prisma = await getPrisma();

//   try {
//     const business = await prisma.business.findUnique({
//       where: { id: businessId },
//       select: {
//         currency: {
//           select: {
//             code: true,
//             symbol: true,
//             name: true,
//             precision: true,
//             locale: true,
//           },
//         },
//       },
//     });

//     return business?.currency || null;
//   } catch (error) {
//     console.error('Error fetching business currency:', error);
//     return null;
//   }
// }

// // utils/currency-formatter.ts
// export interface CurrencyInfo {
//   code: string;
//   symbol: string;
//   name: string;
//   precision: number;
//   locale: string;
// }

// export function formatCurrencyAmount(
//   amount: number,
//   currency: CurrencyInfo | null,
//   options?: {
//     fallbackSymbol?: string;
//     fallbackLocale?: string;
//   },
// ): string {
//   if (!currency) {
//     // Fallback formatting without currency info
//     const fallbackSymbol = options?.fallbackSymbol || '$';
//     const fallbackLocale = options?.fallbackLocale || 'en-US';

//     try {
//       return new Intl.NumberFormat(fallbackLocale, {
//         style: 'currency',
//         currency: 'USD',
//         minimumFractionDigits: 2,
//         maximumFractionDigits: 2,
//       }).format(amount);
//     } catch {
//       return `${fallbackSymbol}${amount.toFixed(2)}`;
//     }
//   }

//   try {
//     return new Intl.NumberFormat(currency.locale, {
//       style: 'currency',
//       currency: currency.code,
//       minimumFractionDigits: currency.precision,
//       maximumFractionDigits: currency.precision,
//     }).format(amount);
//   } catch (error) {
//     console.error('Error formatting currency:', error);
//     // Fallback formatting
//     const symbol = currency.symbol || '$';
//     const precision = currency.precision || 2;
//     return `${symbol}${amount.toFixed(precision)}`;
//   }
// }

// // Optional: Helper function to parse and format currency values
// export function parseAndFormatCurrency(
//   amount: number | null | undefined,
//   currency: CurrencyInfo | null,
//   defaultValue = '—',
// ): string {
//   if (amount === null || amount === undefined) {
//     return defaultValue;
//   }
//   return formatCurrencyAmount(amount, currency);
// }
