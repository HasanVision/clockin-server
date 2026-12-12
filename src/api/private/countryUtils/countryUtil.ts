// import { CountryCode, Currency } from '@prisma/client';
// import { getPrisma } from 'src/db/prisma.service';

// export async function getBranchCountryCode(branchId: string): Promise<CountryCode> {
//   try {
//     const prisma = await getPrisma();
//     const address = await prisma.branchAddress.findFirst({
//       where: { branchId },
//       select: {
//         isoCode: true,
//         country: true,
//         id: true,
//       },
//     });

//     if (!address) {
//       console.warn('⚠️ [getBranchCountryCode] No address found for branch, using default (US)');
//       return CountryCode.US;
//     }

//     if (address.isoCode) {
//       const upperCode = address.isoCode.toUpperCase();
//       // Validate if the code exists in CountryCode enum
//       if (Object.values(CountryCode).includes(upperCode as CountryCode)) {
//         return upperCode as CountryCode;
//       }
//     }

//     if (address.country) {
//       const countryCode = countryNameToCode(address.country);
//       if (countryCode && Object.values(CountryCode).includes(countryCode)) {
//         return countryCode;
//       }
//     }

//     console.warn('⚠️ [getBranchCountryCode] No valid country code found, using default (US)');
//     return CountryCode.US;
//   } catch (error) {
//     console.error('❌ [getBranchCountryCode] Error:', error);
//     return CountryCode.US;
//   }
// }

// export function countryNameToCode(countryName: string): CountryCode | null {
//   const countryMap: Map<string, CountryCode> = new Map([
//     // North America
//     ['united states', CountryCode.US],
//     ['united states of america', CountryCode.US],
//     ['usa', CountryCode.US],
//     ['canada', CountryCode.CA],
//     ['mexico', CountryCode.MX],

//     // Europe
//     ['united kingdom', CountryCode.GB],
//     ['great britain', CountryCode.GB],
//     ['england', CountryCode.GB],
//     ['germany', CountryCode.DE],
//     ['france', CountryCode.FR],
//     ['italy', CountryCode.IT],
//     ['spain', CountryCode.ES],
//     ['netherlands', CountryCode.NL],
//     ['belgium', CountryCode.BE],
//     ['switzerland', CountryCode.CH],
//     ['sweden', CountryCode.SE],
//     ['norway', CountryCode.NO],
//     ['denmark', CountryCode.DK],
//     ['finland', CountryCode.FI],
//     ['portugal', CountryCode.PT],
//     ['ireland', CountryCode.IE],
//     ['austria', CountryCode.AT],
//     ['poland', CountryCode.PL],
//     ['czech republic', CountryCode.CZ],
//     ['hungary', CountryCode.HU],
//     ['romania', CountryCode.RO],
//     ['bulgaria', CountryCode.BG],
//     ['croatia', CountryCode.HR],
//     ['serbia', CountryCode.RS],
//     ['iceland', CountryCode.IS],
//     ['greece', CountryCode.GR],
//     ['luxembourg', CountryCode.LU],
//     ['malta', CountryCode.MT],
//     ['cyprus', CountryCode.CY],
//     ['estonia', CountryCode.EE],
//     ['latvia', CountryCode.LV],
//     ['lithuania', CountryCode.LT],
//     ['slovakia', CountryCode.SK],
//     ['slovenia', CountryCode.SI],

//     // Asia
//     ['japan', CountryCode.JP],
//     ['china', CountryCode.CN],
//     ['india', CountryCode.IN],
//     ['south korea', CountryCode.KR],
//     ['singapore', CountryCode.SG],
//     ['hong kong', CountryCode.HK],
//     ['taiwan', CountryCode.TW],
//     ['thailand', CountryCode.TH],
//     ['malaysia', CountryCode.MY],
//     ['indonesia', CountryCode.ID],
//     ['philippines', CountryCode.PH],
//     ['vietnam', CountryCode.VN],
//     ['pakistan', CountryCode.PK],
//     ['bangladesh', CountryCode.BD],
//     ['sri lanka', CountryCode.LK],
//     ['myanmar', CountryCode.MM],
//     ['kazakhstan', CountryCode.KZ],
//     ['uzbekistan', CountryCode.UZ],
//     ['nepal', CountryCode.NP],
//     ['cambodia', CountryCode.KH],
//     ['laos', CountryCode.LA],
//     ['afghanistan', CountryCode.AF],
//     ['iraq', CountryCode.IQ],
//     ['iran', CountryCode.IR],
//     ['yemen', CountryCode.YE],
//     ['syria', CountryCode.SY],
//     ['jordan', CountryCode.JO],

//     // Middle East
//     ['united arab emirates', CountryCode.AE],
//     ['uae', CountryCode.AE],
//     ['saudi arabia', CountryCode.SA],
//     ['israel', CountryCode.IL],
//     ['qatar', CountryCode.QA],
//     ['kuwait', CountryCode.KW],
//     ['bahrain', CountryCode.BH],
//     ['oman', CountryCode.OM],
//     ['turkey', CountryCode.TR],
//     ['lebanon', CountryCode.LB],
//     ['palestine', CountryCode.PS],

//     // South America
//     ['brazil', CountryCode.BR],
//     ['argentina', CountryCode.AR],
//     ['chile', CountryCode.CL],
//     ['colombia', CountryCode.CO],
//     ['peru', CountryCode.PE],
//     ['uruguay', CountryCode.UY],
//     ['venezuela', CountryCode.VE],
//     ['paraguay', CountryCode.PY],
//     ['bolivia', CountryCode.BO],
//     ['ecuador', CountryCode.EC],
//     ['guyana', CountryCode.GY],
//     ['suriname', CountryCode.SR],

//     // Africa
//     ['south africa', CountryCode.ZA],
//     ['nigeria', CountryCode.NG],
//     ['egypt', CountryCode.EG],
//     ['kenya', CountryCode.KE],
//     ['tanzania', CountryCode.TZ],
//     ['uganda', CountryCode.UG],
//     ['ghana', CountryCode.GH],
//     ['ethiopia', CountryCode.ET],
//     ['morocco', CountryCode.MA],
//     ['angola', CountryCode.AO],
//     ['mozambique', CountryCode.MZ],
//     ['zambia', CountryCode.ZM],
//     ['malawi', CountryCode.MW],
//     ['botswana', CountryCode.BW],
//     ['namibia', CountryCode.NA],
//     ['mauritius', CountryCode.MU],
//     ['seychelles', CountryCode.SC],
//     ['madagascar', CountryCode.MG],
//     ['lesotho', CountryCode.LS],
//     ['eswatini', CountryCode.SZ],
//     ['burundi', CountryCode.BI],
//     ['rwanda', CountryCode.RW],
//     ['djibouti', CountryCode.DJ],
//     ['guinea', CountryCode.GN],
//     ['cameroon', CountryCode.CM],
//     ["côte d'ivoire", CountryCode.CI],
//     ['ivory coast', CountryCode.CI],
//     ['senegal', CountryCode.SN],
//     ['mali', CountryCode.ML],
//     ['burkina faso', CountryCode.BF],
//     ['niger', CountryCode.NE],
//     ['chad', CountryCode.TD],
//     ['central african republic', CountryCode.CF],
//     ['congo', CountryCode.CG],
//     ['gabon', CountryCode.GA],
//     ['equatorial guinea', CountryCode.GQ],
//     ['benin', CountryCode.BJ],
//     ['togo', CountryCode.TG],
//     ['zimbabwe', CountryCode.ZW],
//     ['libya', CountryCode.LY],
//     ['tunisia', CountryCode.TN],
//     ['algeria', CountryCode.DZ],
//     ['sudan', CountryCode.SD],
//     ['south sudan', CountryCode.SS],
//     ['eritrea', CountryCode.ER],

//     // Oceania
//     ['australia', CountryCode.AU],
//     ['new zealand', CountryCode.NZ],
//     ['fiji', CountryCode.FJ],
//     ['papua new guinea', CountryCode.PG],
//     ['solomon islands', CountryCode.SB],
//     ['samoa', CountryCode.WS],
//     ['tonga', CountryCode.TO],
//     ['vanuatu', CountryCode.VU],
//     ['new caledonia', CountryCode.NC],
//     ['french polynesia', CountryCode.PF],
//     ['micronesia', CountryCode.FM],
//     ['marshall islands', CountryCode.MH],
//     ['palau', CountryCode.PW],
//     ['kiribati', CountryCode.KI],

//     // Central America & Caribbean
//     ['guatemala', CountryCode.GT],
//     ['costa rica', CountryCode.CR],
//     ['panama', CountryCode.PA],
//     ['honduras', CountryCode.HN],
//     ['el salvador', CountryCode.SV],
//     ['nicaragua', CountryCode.NI],
//     ['belize', CountryCode.BZ],
//     ['dominican republic', CountryCode.DO],
//     ['cuba', CountryCode.CU],
//     ['jamaica', CountryCode.JM],
//     ['haiti', CountryCode.HT],
//     ['barbados', CountryCode.BB],
//     ['trinidad and tobago', CountryCode.TT],
//     ['bahamas', CountryCode.BS],
//     ['bermuda', CountryCode.BM],

//     // Eastern Europe
//     ['ukraine', CountryCode.UA],
//     ['russia', CountryCode.RU],
//     ['belarus', CountryCode.BY],
//     ['moldova', CountryCode.MD],
//     ['georgia', CountryCode.GE],
//   ]);

//   const normalizedName = countryName.toLowerCase().trim();
//   return countryMap.get(normalizedName) || null;
// }

// export async function getCountryCurrency(countryCode: CountryCode) {
//   try {
//     const prisma = await getPrisma();
//     const country = await prisma.country.findUnique({
//       where: { code: countryCode },
//       include: { currency: true },
//     });

//     if (country?.currency) {
//       return country.currency;
//     }

//     // Fallback mapping for countries not in database
//     const currencyFallbackMap: Record<CountryCode, Currency> = {
//       // North America
//       [CountryCode.US]: Currency.USD,
//       [CountryCode.CA]: Currency.CAD,
//       [CountryCode.MX]: Currency.MXN,

//       // Europe
//       [CountryCode.GB]: Currency.GBP,
//       [CountryCode.FR]: Currency.EUR,
//       [CountryCode.DE]: Currency.EUR,
//       [CountryCode.IT]: Currency.EUR,
//       [CountryCode.ES]: Currency.EUR,
//       [CountryCode.NL]: Currency.EUR,
//       [CountryCode.BE]: Currency.EUR,
//       [CountryCode.CH]: Currency.CHF,
//       [CountryCode.SE]: Currency.SEK,
//       [CountryCode.NO]: Currency.NOK,
//       [CountryCode.DK]: Currency.DKK,
//       [CountryCode.FI]: Currency.EUR,
//       [CountryCode.PT]: Currency.EUR,
//       [CountryCode.IE]: Currency.EUR,
//       [CountryCode.AT]: Currency.EUR,
//       [CountryCode.PL]: Currency.PLN,
//       [CountryCode.CZ]: Currency.CZK,
//       [CountryCode.HU]: Currency.HUF,
//       [CountryCode.RO]: Currency.RON,
//       [CountryCode.BG]: Currency.BGN,
//       [CountryCode.HR]: Currency.HRK,
//       [CountryCode.RS]: Currency.RSD,
//       [CountryCode.IS]: Currency.ISK,
//       [CountryCode.GR]: Currency.EUR,
//       [CountryCode.LU]: Currency.EUR,
//       [CountryCode.MT]: Currency.EUR,
//       [CountryCode.CY]: Currency.EUR,
//       [CountryCode.EE]: Currency.EUR,
//       [CountryCode.LV]: Currency.EUR,
//       [CountryCode.LT]: Currency.EUR,
//       [CountryCode.SK]: Currency.EUR,
//       [CountryCode.SI]: Currency.EUR,

//       // Asia
//       [CountryCode.JP]: Currency.JPY,
//       [CountryCode.CN]: Currency.CNY,
//       [CountryCode.IN]: Currency.INR,
//       [CountryCode.KR]: Currency.KRW,
//       [CountryCode.SG]: Currency.SGD,
//       [CountryCode.HK]: Currency.HKD,
//       [CountryCode.TW]: Currency.TWD,
//       [CountryCode.TH]: Currency.THB,
//       [CountryCode.MY]: Currency.MYR,
//       [CountryCode.ID]: Currency.IDR,
//       [CountryCode.PH]: Currency.PHP,
//       [CountryCode.VN]: Currency.VND,
//       [CountryCode.PK]: Currency.PKR,
//       [CountryCode.BD]: Currency.BDT,
//       [CountryCode.LK]: Currency.LKR,
//       [CountryCode.MM]: Currency.MMK,
//       [CountryCode.KZ]: Currency.KZT,
//       [CountryCode.UZ]: Currency.UZS,
//       [CountryCode.NP]: Currency.NPR,
//       [CountryCode.KH]: Currency.KHR,
//       [CountryCode.LA]: Currency.LAK,
//       [CountryCode.AF]: Currency.AFN,
//       [CountryCode.IQ]: Currency.IQD,
//       [CountryCode.IR]: Currency.IRR,
//       [CountryCode.YE]: Currency.YER,
//       [CountryCode.SY]: Currency.SYP,
//       [CountryCode.JO]: Currency.JOD,

//       // Middle East
//       [CountryCode.AE]: Currency.AED,
//       [CountryCode.SA]: Currency.SAR,
//       [CountryCode.IL]: Currency.ILS,
//       [CountryCode.QA]: Currency.QAR,
//       [CountryCode.KW]: Currency.KWD,
//       [CountryCode.BH]: Currency.BHD,
//       [CountryCode.OM]: Currency.OMR,
//       [CountryCode.TR]: Currency.TRY,
//       [CountryCode.LB]: Currency.LBP,
//       [CountryCode.PS]: Currency.ILS,

//       // South America
//       [CountryCode.BR]: Currency.BRL,
//       [CountryCode.AR]: Currency.ARS,
//       [CountryCode.CL]: Currency.CLP,
//       [CountryCode.CO]: Currency.COP,
//       [CountryCode.PE]: Currency.PEN,
//       [CountryCode.UY]: Currency.UYU,
//       [CountryCode.VE]: Currency.VES,
//       [CountryCode.PY]: Currency.PYG,
//       [CountryCode.BO]: Currency.BOB,
//       [CountryCode.EC]: Currency.USD,
//       [CountryCode.GY]: Currency.GYD,
//       [CountryCode.SR]: Currency.SRD,

//       // Africa
//       [CountryCode.ZA]: Currency.ZAR,
//       [CountryCode.NG]: Currency.NGN,
//       [CountryCode.EG]: Currency.EGP,
//       [CountryCode.KE]: Currency.KES,
//       [CountryCode.TZ]: Currency.TZS,
//       [CountryCode.UG]: Currency.UGX,
//       [CountryCode.GH]: Currency.GHS,
//       [CountryCode.ET]: Currency.ETB,
//       [CountryCode.MA]: Currency.MAD,
//       [CountryCode.AO]: Currency.AOA,
//       [CountryCode.MZ]: Currency.MZN,
//       [CountryCode.ZM]: Currency.ZMW,
//       [CountryCode.MW]: Currency.MWK,
//       [CountryCode.BW]: Currency.BWP,
//       [CountryCode.NA]: Currency.NAD,
//       [CountryCode.MU]: Currency.MUR,
//       [CountryCode.SC]: Currency.SCR,
//       [CountryCode.MG]: Currency.MGA,
//       [CountryCode.LS]: Currency.LSL,
//       [CountryCode.SZ]: Currency.SZL,
//       [CountryCode.BI]: Currency.BIF,
//       [CountryCode.RW]: Currency.RWF,
//       [CountryCode.DJ]: Currency.DJF,
//       [CountryCode.GN]: Currency.GNF,
//       [CountryCode.CM]: Currency.XAF,
//       [CountryCode.CI]: Currency.XOF,
//       [CountryCode.SN]: Currency.XOF,
//       [CountryCode.ML]: Currency.XOF,
//       [CountryCode.BF]: Currency.XOF,
//       [CountryCode.NE]: Currency.XOF,
//       [CountryCode.TD]: Currency.XAF,
//       [CountryCode.CF]: Currency.XAF,
//       [CountryCode.CG]: Currency.XAF,
//       [CountryCode.GA]: Currency.XAF,
//       [CountryCode.GQ]: Currency.XAF,
//       [CountryCode.BJ]: Currency.XOF,
//       [CountryCode.TG]: Currency.XOF,
//       [CountryCode.ZW]: Currency.USD,
//       [CountryCode.LY]: Currency.LYD,
//       [CountryCode.TN]: Currency.TND,
//       [CountryCode.DZ]: Currency.DZD,
//       [CountryCode.SD]: Currency.SDG,
//       [CountryCode.SS]: Currency.SSP,
//       [CountryCode.ER]: Currency.ERN,

//       // Oceania
//       [CountryCode.AU]: Currency.AUD,
//       [CountryCode.NZ]: Currency.NZD,
//       [CountryCode.FJ]: Currency.FJD,
//       [CountryCode.PG]: Currency.PGK,
//       [CountryCode.SB]: Currency.SBD,
//       [CountryCode.WS]: Currency.WST,
//       [CountryCode.TO]: Currency.TOP,
//       [CountryCode.VU]: Currency.VUV,
//       [CountryCode.NC]: Currency.XPF,
//       [CountryCode.PF]: Currency.XPF,
//       [CountryCode.FM]: Currency.USD,
//       [CountryCode.MH]: Currency.USD,
//       [CountryCode.PW]: Currency.USD,
//       [CountryCode.KI]: Currency.AUD,

//       // Central America & Caribbean
//       [CountryCode.GT]: Currency.GTQ,
//       [CountryCode.CR]: Currency.CRC,
//       [CountryCode.PA]: Currency.USD,
//       [CountryCode.HN]: Currency.HNL,
//       [CountryCode.SV]: Currency.USD,
//       [CountryCode.NI]: Currency.NIO,
//       [CountryCode.BZ]: Currency.BZD,
//       [CountryCode.DO]: Currency.DOP,
//       [CountryCode.CU]: Currency.CUP,
//       [CountryCode.JM]: Currency.JMD,
//       [CountryCode.HT]: Currency.HTG,
//       [CountryCode.BB]: Currency.BBD,
//       [CountryCode.TT]: Currency.TTD,
//       [CountryCode.BS]: Currency.BSD,
//       [CountryCode.BM]: Currency.BMD,

//       // Eastern Europe
//       [CountryCode.UA]: Currency.UAH,
//       [CountryCode.RU]: Currency.RUB,
//       [CountryCode.BY]: Currency.BYN,
//       [CountryCode.MD]: Currency.MDL,
//       [CountryCode.GE]: Currency.GEL,
//     };
//     const currencyCode = currencyFallbackMap[countryCode] || Currency.USD;

//     const currencyConfig = await prisma.currencyConfig.findUnique({
//       where: { code: currencyCode },
//     });

//     if (currencyConfig) {
//       return currencyConfig;
//     }

//     console.warn('⚠️ [getCountryCurrency] No currency config found, using USD');
//     const usdConfig = await prisma.currencyConfig.findUnique({
//       where: { code: Currency.USD },
//     });

//     if (!usdConfig) {
//       throw new Error('USD currency config not found in database');
//     }

//     return usdConfig;
//   } catch (error) {
//     const prisma = await getPrisma();
//     console.error('❌ [getCountryCurrency] Error:', error);
//     // Return USD as ultimate fallback
//     const usdConfig = await prisma.currencyConfig.findUnique({
//       where: { code: Currency.USD },
//     });

//     if (!usdConfig) {
//       throw new Error('USD currency config not found in database');
//     }

//     return usdConfig;
//   }
// }
