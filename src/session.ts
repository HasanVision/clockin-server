// src/types/session.ts
import session from 'express-session';

// Create a new interface merging the types
interface CustomSessionData {
  userId: string;
  selectedProfileId?: string;
  lastActive?: Date;
  userAgent?: string;
  visitorTracked?: boolean;
  userLanguage?: string;
}

export type CustomSession = session.Session & CustomSessionData;

// Augment the module
declare module 'express-session' {
  // This merges with the existing SessionData interface
  interface SessionData {
    userId: CustomSessionData['userId'];
    selectedProfileId?: CustomSessionData['selectedProfileId'];
    lastActive?: CustomSessionData['lastActive'];
    userAgent?: CustomSessionData['userAgent'];
    visitorTracked?: boolean;
    userLanguage?: string;
  }
}
