import { Router } from 'express';
// import AuthRoutes from './auth/authRoutes';

// import AuthenticatedRoutes from './private/authenticatedRoutes';
// import { authMiddleware } from './auth/middlewares/authMiddleware';

// import { getCountryPricingForVisitiors } from './public/getPricing';
// // import { getAllCountries } from './private/branch/Manager/address/country/countryController';
// import { trackPricingVisit } from './public/priving-tracking.middleware';
// import { attachVercelGeoData } from './public/middleware/vercel-geo.middleware';
// import sessionRoutes from './public/consent-cookie/session.routes';

const ApiRoutes = Router();

// ApiRoutes.use('/',attachVercelGeoData, AuthRoutes);
// ApiRoutes.get('/country-price',attachVercelGeoData,   trackPricingVisit ,getCountryPricingForVisitiors);
// // ApiRoutes.get('/get-all-countries', getAllCountries);

//   ApiRoutes.use('/', sessionRoutes);

// ApiRoutes.use('/', authMiddleware,  attachVercelGeoData,AuthenticatedRoutes);

export default ApiRoutes;
