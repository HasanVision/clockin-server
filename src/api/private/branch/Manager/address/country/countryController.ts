// import { Request, Response } from 'express';
// import { CountryUtil } from './get-country-list';

// // GET /api/countries
// export const getAllCountries = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const countries = await CountryUtil.getCountyList();
    
//     res.status(200).json({
//       success: true,
//       data: countries,
//       message: 'Countries retrieved successfully'
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to retrieve countries'
//     });
//   }
// };

// // GET /api/countries/:id
// export const getCountryById = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const countries = await CountryUtil.getCountyList();
//     const country = countries.find(c => c.code === id);
    
//     if (!country) {
//       res.status(404).json({
//         success: false,
//         message: 'Country not found'
//       });
//       return;
//     }
    
//     res.status(200).json({
//       success: true,
//       data: country
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };

