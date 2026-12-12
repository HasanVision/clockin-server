// // font.utils.ts - Updated to use the installed npm package
// import * as fs from 'fs';
// import * as path from 'path';
// import { fileURLToPath } from 'url';
// import { PDFDocument, StandardFonts } from 'pdf-lib';
// import fontkit from '@pdf-lib/fontkit';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// export interface FontResources {
//   regular: Uint8Array;
//   bold: Uint8Array;
// }

// export function loadArabicFonts(): FontResources | null {
//   const projectRoot = path.resolve(__dirname, '../../../../..');
//   const fontPath = path.join(
//     projectRoot,
//     'fonts/Noto_Sans_Arabic/static/NotoSansArabic-Regular.ttf'
//   );

//   if (!fs.existsSync(fontPath)) {
//     return null;
//   }

//   const boldPath = fontPath.replace('Regular', 'Bold');

//   try {
//     const regularBytes = fs.readFileSync(fontPath);
//     const boldBytes = fs.existsSync(boldPath)
//       ? fs.readFileSync(boldPath)
//       : regularBytes;

//     return { regular: regularBytes, bold: boldBytes };
//   } catch (error) {
//     console.error('Error loading Arabic fonts:', error);
//     return null;
//   }
// }

// export function loadTurkishFonts(): FontResources | null {
//   try {
//     // Import the font files from @fontsource/noto-sans
//     // Note: We need to use dynamic import or require to get the actual file paths
//     const notoSansPackagePath = path.dirname(
//       require.resolve('@fontsource/noto-sans')
//     );

//     // The font files are typically in the 'files' directory
//     const regularPath = path.join(
//       notoSansPackagePath,
//       'files',
//       'noto-sans-latin-400-normal.woff'
//     );
//     const boldPath = path.join(
//       notoSansPackagePath,
//       'files',
//       'noto-sans-latin-700-normal.woff'
//     );

    

//     if (fs.existsSync(regularPath)) {
//       const regularBytes = fs.readFileSync(regularPath);
//       const boldBytes = fs.existsSync(boldPath)
//         ? fs.readFileSync(boldPath)
//         : regularBytes;

//       return { regular: regularBytes, bold: boldBytes };
//     } else {
//       console.warn('Noto Sans font files not found in expected location');
//       // Fallback to checking alternative locations
//       return loadTurkishFontsFallback();
//     }
//   } catch (error) {
//     console.warn(
//       'Could not load @fontsource/noto-sans, using fallback:',
//       error
//     );
//     return loadTurkishFontsFallback();
//   }
// }

// function loadTurkishFontsFallback(): FontResources | null {
//   const projectRoot = path.resolve(__dirname, '../../../../..');

//   // Fallback 1: Try the general Noto Sans directory
//   const notoSansPath = path.join(
//     projectRoot,
//     'fonts/Noto_Sans/NotoSans-Regular.ttf'
//   );
//   if (fs.existsSync(notoSansPath)) {
//     try {
//       const regularBytes = fs.readFileSync(notoSansPath);
//       const boldPath = path.join(
//         projectRoot,
//         'fonts/Noto_Sans/NotoSans-Bold.ttf'
//       );
//       const boldBytes = fs.existsSync(boldPath)
//         ? fs.readFileSync(boldPath)
//         : regularBytes;
//       return { regular: regularBytes, bold: boldBytes };
//     } catch (error) {
//       console.warn('Error loading local Noto Sans:', error);
//     }
//   }

//   // Fallback 2: Use Arabic font as last resort
//   const arabicFonts = loadArabicFonts();
//   if (arabicFonts) {
//     return arabicFonts;
//   }

//   console.warn('No Turkish font sources available');
//   return null;
// }

// export async function setupPdfDocument(): Promise<{
//   pdfDoc: PDFDocument;
//   page: any;
//   width: number;
//   height: number;
// }> {
//   const pdfDoc = await PDFDocument.create();
//   pdfDoc.registerFontkit(fontkit);

//   const page = pdfDoc.addPage();
//   const { width, height } = page.getSize();

//   return { pdfDoc, page, width, height };
// }

// export async function setupFonts(
//   pdfDoc: PDFDocument,
//   isArabic = false,
//   locale = 'en'
// ): Promise<{ font: any; bold: any }> {

//   // Priority 1: Use Arabic fonts if explicitly requested
//   if (isArabic) {
//     const arabicFonts = loadArabicFonts();
//     if (arabicFonts) {
//       try {
//         const font = await pdfDoc.embedFont(arabicFonts.regular, {
//           subset: true,
//         });
//         const bold = await pdfDoc.embedFont(arabicFonts.bold, { subset: true });
//         return { font, bold };
//       } catch (embedError) {
//         console.warn('Failed to embed Arabic fonts:', embedError);
//       }
//     }
//   }

//   // Priority 2: Use proper fonts for Turkish locale
//   if (locale === 'tr') {
//     const turkishFonts = loadTurkishFonts();
//     if (turkishFonts) {
//       try {
//         const font = await pdfDoc.embedFont(turkishFonts.regular, {
//           subset: true,
//         });
//         const bold = await pdfDoc.embedFont(turkishFonts.bold, {
//           subset: true,
//         });
//         return { font, bold };
//       } catch (embedError) {
//         console.warn(
//           'Failed to embed Turkish fonts, using standard fonts:',
//           embedError
//         );
//       }
//     } else {
//       console.warn('No Turkish fonts available, using standard fonts');
//     }
//   }

//   // Priority 3: Fallback to standard fonts
//   try {
//     const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
//     const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
//     return { font, bold };
//   } catch (error) {
//     console.error('Error embedding standard fonts:', error);
//     throw error;
//   }
// }

// export function applyBidiText(text: string, isRTL = false): string {
//   if (!text || !isRTL) {
//     return text;
//   }
//   return text;
// }

// export function shapePureArabic(text: string): string {
//   const arabicReshaper = require('arabic-reshaper');
//   const ARABIC_REGEX = /^[\u0600-\u06FF\s،؛؟]+$/;

//   if (!ARABIC_REGEX.test(text.trim())) {
//     return text;
//   }

//   try {
//     const anyReshaper: any = arabicReshaper;
//     const reshaperFn =
//       typeof anyReshaper === 'function'
//         ? anyReshaper
//         : typeof anyReshaper?.reshape === 'function'
//         ? anyReshaper.reshape.bind(anyReshaper)
//         : null;

//     return reshaperFn ? String(reshaperFn(text)) : text;
//   } catch {
//     return text;
//   }
// }

// // Debug function to check what fonts are available
// export function debugFontLocations(): void {

//   try {
//     const notoSansPackagePath = path.dirname(
//       require.resolve('@fontsource/noto-sans')
//     );

//     const filesDir = path.join(notoSansPackagePath, 'files');
//     if (fs.existsSync(filesDir)) {
//       const fontFiles = fs.readdirSync(filesDir);
//     } 
//   } catch (error) {
//     console.error('Could not resolve @fontsource/noto-sans:', error);
//   }
// }
