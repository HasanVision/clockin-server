import cors from 'cors';

const ALLOWED_DOMAIN_PATTERNS = [
  /^http:\/\/localhost(:\d+)?$/,
  /^http:\/\/127\.0\.0\.1(:\d+)?$/,
  /^http:\/\/192\.168\.\d{1,3}\.\d{1,3}(:\d+)?$/,
  /^http:\/\/10\.0\.2\.2(:\d+)?$/,
  /^https:\/\/([a-z0-9-]+\.)?youclockin\.com$/,
  /^https:\/\/([a-z0-9-]+\.)?youclockin\.dev$/, // Preview domain with subdomains
  /^https:\/\/.*\.vercel\.app$/,
];

const isOriginAllowed = (origin: string | undefined): boolean => {
  if (!origin) return true;

  return ALLOWED_DOMAIN_PATTERNS.some((pattern) => pattern.test(origin));
};

export const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (isOriginAllowed(origin)) {
      callback(null, true);
    } else {
      console.warn(`🚨 CORS blocked: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'profile-id',
    'x-timezone',
    'x-requested-with',
    'x-request-id',
    'X-Anonymous-Id',
  ],
  exposedHeaders: ['set-cookie', 'x-timezone', 'x-request-id'],
  maxAge: 86400,
};

export default cors(corsOptions);
