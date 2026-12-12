// import { Request } from 'express';
// const getClientBrowserLanguage = (req: Request): string => {
//   // 1. Check session override (now type-safe)
//   if (req.session?.userLanguage) {
//     return req.session.userLanguage;
//   }

//   // 2. Parse Accept-Language header
//   const acceptLanguage = req.headers['accept-language'];

//   if (!acceptLanguage) {
//     return 'en';
//   }

//   // 3. Extract primary language tag
//   const language = acceptLanguage
//     .split(',')[0] // Take first language
//     .split(';')[0] // Remove quality weights
//     .trim() // Clean whitespace
//     .toLowerCase(); // Standardize case

//   return language;
// };
// export default getClientBrowserLanguage;
