// export function applyBidiText(text: string, isRTL = false): string {
//   if (!text || !isRTL) {
//     return text;
//   }

//   try {
//     // For simple cases, just return the text and let PDF layout handle alignment
//     // The key is to NOT manually reverse strings
//     return text;
//   } catch (error) {
//     console.error('Error applying BIDI:', error);
//     return text;
//   }
// }

// // Alternative: Only handle pure Arabic text with arabic-reshaper
// export function shapePureArabic(text: string): string {
//   const arabicReshaper = require('arabic-reshaper');
//   const ARABIC_REGEX = /^[\u0600-\u06FF\s،؛؟]+$/; // Only Arabic chars and punctuation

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

//     if (!reshaperFn) return text;

//     return String(reshaperFn(text));
//   } catch {
//     return text;
//   }
// }
