// import { Request, Response } from 'express';
// import bcrypt from 'bcryptjs';
// import { getPrisma } from 'src/db/prisma.service';
// import { generateMagicOTBToken } from './generateTokens/generateVerificationToken.js';
// import { generateUniqueProfileName } from './generateUniqueProfileName.js';
// import { sendMagicLinkEmail } from '../mail/auth/sendMagicLinkEmail.js';
// import { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator.js';

// // Translations object
// const translations = {
//   en: {
//     firstNameMin: 'First name must be at least 2 characters',
//     firstNameMax: 'First name must be less than 50 characters',
//     lastNameMin: 'Last name must be at least 2 characters',
//     lastNameMax: 'Last name must be less than 50 characters',
//     emailInvalid: 'Please enter a valid email address',
//     emailMax: 'Email must be less than 100 characters',
//     passwordMin: 'Password must be at least 8 characters',
//     passwordMax: 'Password must be less than 100 characters',
//     localeInvalid: 'Invalid locale',
//     allFieldsRequired: 'All fields are required',
//     validationFailed: 'Validation failed',
//     accountExists: 'Account already exists',
//     accountExistsMessage:
//       'An account with this email already exists. Please login or use a different email.',
//     registrationSuccess: 'Registration successful! Please check your email to verify your account.',
//     registrationSuccessNoEmail:
//       'Registration successful, but verification email could not be sent.',
//     emailVerificationFailed: 'Please contact support to verify your email.',
//     duplicateData: 'Account already exists',
//     duplicateDataMessage: 'An account with this email already exists.',
//     invalidReference: 'Invalid data reference',
//     invalidReferenceMessage: 'There was an issue with the registration data.',
//     invalidData: 'Invalid reference data',
//     invalidDataMessage: 'Some required reference data is missing.',
//     databaseError: 'Database error',
//     databaseErrorMessage: 'There was a problem with the database operation.',
//     serverError: 'Internal server error',
//     serverErrorMessage: 'An unexpected error occurred. Please try again later.',
//     fieldFirstName: 'First name is required',
//     fieldLastName: 'Last name is required',
//     fieldEmail: 'Email is required',
//     fieldPassword: 'Password is required',
//   },
//   fr: {
//     firstNameMin: 'Le prénom doit contenir au moins 2 caractères',
//     firstNameMax: 'Le prénom doit contenir moins de 50 caractères',
//     lastNameMin: 'Le nom doit contenir au moins 2 caractères',
//     lastNameMax: 'Le nom doit contenir moins de 50 caractères',
//     emailInvalid: 'Veuillez entrer une adresse email valide',
//     emailMax: "L'email doit contenir moins de 100 caractères",
//     passwordMin: 'Le mot de passe doit contenir au moins 8 caractères',
//     passwordMax: 'Le mot de passe doit contenir moins de 100 caractères',
//     localeInvalid: 'Paramètre régional invalide',
//     allFieldsRequired: 'Tous les champs sont requis',
//     validationFailed: 'Échec de la validation',
//     accountExists: 'Compte existe déjà',
//     accountExistsMessage:
//       'Un compte avec cet email existe déjà. Veuillez vous connecter ou utiliser un autre email.',
//     registrationSuccess:
//       'Inscription réussie ! Veuillez vérifier votre email pour confirmer votre compte.',
//     registrationSuccessNoEmail:
//       "Inscription réussie, mais l'email de vérification n'a pas pu être envoyé.",
//     emailVerificationFailed: 'Veuillez contacter le support pour vérifier votre email.',
//     duplicateData: 'Compte existe déjà',
//     duplicateDataMessage: 'Un compte avec cet email existe déjà.',
//     invalidReference: 'Référence de données invalide',
//     invalidReferenceMessage: "Un problème est survenu avec les données d'inscription.",
//     invalidData: 'Données de référence invalides',
//     invalidDataMessage: 'Certaines données de référence requises sont manquantes.',
//     databaseError: 'Erreur de base de données',
//     databaseErrorMessage: "Un problème est survenu avec l'opération de base de données.",
//     serverError: 'Erreur interne du serveur',
//     serverErrorMessage: "Une erreur inattendue s'est produite. Veuillez réessayer plus tard.",
//     fieldFirstName: 'Le prénom est requis',
//     fieldLastName: 'Le nom est requis',
//     fieldEmail: "L'email est requis",
//     fieldPassword: 'Le mot de passe est requis',
//   },
//   ar: {
//     firstNameMin: 'يجب أن لا يقل الاسم الأول عن حرفين',
//     firstNameMax: 'يجب أن لا يزيد الاسم الأول عن 50 حرفاً',
//     lastNameMin: 'يجب أن لا يقل اسم العائلة عن حرفين',
//     lastNameMax: 'يجب أن لا يزيد اسم العائلة عن 50 حرفاً',
//     emailInvalid: 'الرجاء إدخال بريد إلكتروني صحيح',
//     emailMax: 'يجب أن لا يزيد البريد الإلكتروني عن 100 حرف',
//     passwordMin: 'يجب أن لا تقل كلمة المرور عن 8 أحرف',
//     passwordMax: 'يجب أن لا تزيد كلمة المرور عن 100 حرف',
//     localeInvalid: 'اللغة المحددة غير صالحة',
//     allFieldsRequired: 'جميع الحقول مطلوبة',
//     validationFailed: 'فشل التحقق من صحة البيانات',
//     accountExists: 'الحساب موجود مسبقاً',
//     accountExistsMessage:
//       'يوجد حساب مسجل بهذا البريد الإلكتروني مسبقاً. الرجاء تسجيل الدخول أو استخدام بريد إلكتروني آخر.',
//     registrationSuccess: 'تم التسجيل بنجاح! الرجاء التحقق من بريدك الإلكتروني لتفعيل حسابك.',
//     registrationSuccessNoEmail: 'تم التسجيل بنجاح، لكن لم يتم إرسال بريد التحقق.',
//     emailVerificationFailed: 'الرجاء الاتصال بالدعم لتفعيل بريدك الإلكتروني.',
//     duplicateData: 'الحساب موجود مسبقاً',
//     duplicateDataMessage: 'يوجد حساب مسجل بهذا البريد الإلكتروني مسبقاً.',
//     invalidReference: 'مرجع بيانات غير صالح',
//     invalidReferenceMessage: 'حدثت مشكلة في بيانات التسجيل.',
//     invalidData: 'بيانات مرجعية غير صالحة',
//     invalidDataMessage: 'بعض البيانات المرجعية المطلوبة غير موجودة.',
//     databaseError: 'خطأ في قاعدة البيانات',
//     databaseErrorMessage: 'حدثت مشكلة في عملية قاعدة البيانات.',
//     serverError: 'خطأ داخلي في الخادم',
//     serverErrorMessage: 'حدث خطأ غير متوقع. الرجاء المحاولة مرة أخرى لاحقاً.',
//     fieldFirstName: 'الاسم الأول مطلوب',
//     fieldLastName: 'اسم العائلة مطلوب',
//     fieldEmail: 'البريد الإلكتروني مطلوب',
//     fieldPassword: 'كلمة المرور مطلوبة',
//   },
//   tr: {
//     firstNameMin: 'Ad en az 2 karakter olmalıdır',
//     firstNameMax: 'Ad 50 karakterden az olmalıdır',
//     lastNameMin: 'Soyad en az 2 karakter olmalıdır',
//     lastNameMax: 'Soyad 50 karakterden az olmalıdır',
//     emailInvalid: 'Lütfen geçerli bir e-posta adresi girin',
//     emailMax: 'E-posta 100 karakterden az olmalıdır',
//     passwordMin: 'Şifre en az 8 karakter olmalıdır',
//     passwordMax: 'Şifre 100 karakterden az olmalıdır',
//     localeInvalid: 'Geçersiz dil ayarı',
//     allFieldsRequired: 'Tüm alanlar gereklidir',
//     validationFailed: 'Doğrulama başarısız',
//     accountExists: 'Hesap zaten mevcut',
//     accountExistsMessage:
//       'Bu e-posta ile kayıtlı bir hesap zaten var. Lütfen giriş yapın veya farklı bir e-posta kullanın.',
//     registrationSuccess: 'Kayıt başarılı! Hesabınızı doğrulamak için e-postanızı kontrol edin.',
//     registrationSuccessNoEmail: 'Kayıt başarılı, ancak doğrulama e-postası gönderilemedi.',
//     emailVerificationFailed: 'E-postanızı doğrulamak için destek ekibiyle iletişime geçin.',
//     duplicateData: 'Hesap zaten mevcut',
//     duplicateDataMessage: 'Bu e-posta ile kayıtlı bir hesap zaten var.',
//     invalidReference: 'Geçersiz veri referansı',
//     invalidReferenceMessage: 'Kayıt verilerinde bir sorun oluştu.',
//     invalidData: 'Geçersiz referans verisi',
//     invalidDataMessage: 'Gerekli bazı referans verileri eksik.',
//     databaseError: 'Veritabanı hatası',
//     databaseErrorMessage: 'Veritabanı işleminde bir sorun oluştu.',
//     serverError: 'Sunucu iç hatası',
//     serverErrorMessage: 'Beklenmeyen bir hata oluştu. Lütfen daha sonra tekrar deneyin.',
//     fieldFirstName: 'Ad gereklidir',
//     fieldLastName: 'Soyad gereklidir',
//     fieldEmail: 'E-posta gereklidir',
//     fieldPassword: 'Şifre gereklidir',
//   },
//   es: {
//     firstNameMin: 'El nombre debe tener al menos 2 caracteres',
//     firstNameMax: 'El nombre debe tener menos de 50 caracteres',
//     lastNameMin: 'El apellido debe tener al menos 2 caracteres',
//     lastNameMax: 'El apellido debe tener menos de 50 caracteres',
//     emailInvalid: 'Por favor, ingrese una dirección de correo electrónico válida',
//     emailMax: 'El correo electrónico debe tener menos de 100 caracteres',
//     passwordMin: 'La contraseña debe tener al menos 8 caracteres',
//     passwordMax: 'La contraseña debe tener menos de 100 caracteres',
//     localeInvalid: 'Configuración regional inválida',
//     allFieldsRequired: 'Todos los campos son obligatorios',
//     validationFailed: 'Error de validación',
//     accountExists: 'La cuenta ya existe',
//     accountExistsMessage:
//       'Ya existe una cuenta con este correo electrónico. Por favor, inicie sesión o use otro correo.',
//     registrationSuccess: '¡Registro exitoso! Por favor, revise su correo para verificar su cuenta.',
//     registrationSuccessNoEmail:
//       'Registro exitoso, pero no se pudo enviar el correo de verificación.',
//     emailVerificationFailed: 'Por favor, contacte al soporte para verificar su correo electrónico.',
//     duplicateData: 'La cuenta ya existe',
//     duplicateDataMessage: 'Ya existe una cuenta con este correo electrónico.',
//     invalidReference: 'Referencia de datos inválida',
//     invalidReferenceMessage: 'Hubo un problema con los datos de registro.',
//     invalidData: 'Datos de referencia inválidos',
//     invalidDataMessage: 'Faltan algunos datos de referencia requeridos.',
//     databaseError: 'Error de base de datos',
//     databaseErrorMessage: 'Hubo un problema con la operación de base de datos.',
//     serverError: 'Error interno del servidor',
//     serverErrorMessage: 'Ocurrió un error inesperado. Por favor, intente más tarde.',
//     fieldFirstName: 'El nombre es obligatorio',
//     fieldLastName: 'El apellido es obligatorio',
//     fieldEmail: 'El correo electrónico es obligatorio',
//     fieldPassword: 'La contraseña es obligatoria',
//   },
//   de: {
//     firstNameMin: 'Der Vorname muss mindestens 2 Zeichen lang sein',
//     firstNameMax: 'Der Vorname muss weniger als 50 Zeichen lang sein',
//     lastNameMin: 'Der Nachname muss mindestens 2 Zeichen lang sein',
//     lastNameMax: 'Der Nachname muss weniger als 50 Zeichen lang sein',
//     emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
//     emailMax: 'Die E-Mail muss weniger als 100 Zeichen lang sein',
//     passwordMin: 'Das Passwort muss mindestens 8 Zeichen lang sein',
//     passwordMax: 'Das Passwort muss weniger als 100 Zeichen lang sein',
//     localeInvalid: 'Ungültiges Gebietsschema',
//     allFieldsRequired: 'Alle Felder sind erforderlich',
//     validationFailed: 'Validierung fehlgeschlagen',
//     accountExists: 'Konto bereits vorhanden',
//     accountExistsMessage:
//       'Ein Konto mit dieser E-Mail existiert bereits. Bitte melden Sie sich an oder verwenden Sie eine andere E-Mail.',
//     registrationSuccess:
//       'Registrierung erfolgreich! Bitte überprüfen Sie Ihre E-Mail, um Ihr Konto zu bestätigen.',
//     registrationSuccessNoEmail:
//       'Registrierung erfolgreich, aber die Bestätigungs-E-Mail konnte nicht gesendet werden.',
//     emailVerificationFailed: 'Bitte kontaktieren Sie den Support, um Ihre E-Mail zu bestätigen.',
//     duplicateData: 'Konto bereits vorhanden',
//     duplicateDataMessage: 'Ein Konto mit dieser E-Mail existiert bereits.',
//     invalidReference: 'Ungültige Datenreferenz',
//     invalidReferenceMessage: 'Es gab ein Problem mit den Registrierungsdaten.',
//     invalidData: 'Ungültige Referenzdaten',
//     invalidDataMessage: 'Einige erforderliche Referenzdaten fehlen.',
//     databaseError: 'Datenbankfehler',
//     databaseErrorMessage: 'Es gab ein Problem mit dem Datenbankvorgang.',
//     serverError: 'Interner Serverfehler',
//     serverErrorMessage:
//       'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.',
//     fieldFirstName: 'Vorname ist erforderlich',
//     fieldLastName: 'Nachname ist erforderlich',
//     fieldEmail: 'E-Mail ist erforderlich',
//     fieldPassword: 'Passwort ist erforderlich',
//   },
// };

// const getTranslation = (locale: Locale, key: keyof typeof translations.en) => {
//   return translations[locale]?.[key] || translations.en[key];
// };

// const register = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const prisma = await getPrisma();

//     const { firstName, lastName, email, password } = req.body;
//     const timezone = req.timezone || 'UTC';
//     const countryCode = req.country;
//     const locale = (req.locale as Locale) || 'en';

//     // Validate required fields
//     if (!firstName || !lastName || !email || !password) {
//       res.status(400).json({
//         success: false,
//         error: getTranslation(locale, 'allFieldsRequired'),
//         code: 'MISSING_FIELDS',
//         fields: {
//           firstName: !firstName ? getTranslation(locale, 'fieldFirstName') : null,
//           lastName: !lastName ? getTranslation(locale, 'fieldLastName') : null,
//           email: !email ? getTranslation(locale, 'fieldEmail') : null,
//           password: !password ? getTranslation(locale, 'fieldPassword') : null,
//         },
//       });
//       return;
//     }

//     const getCurrencyFromCountryCode = await prisma.country.findUnique({
//       where: { code: countryCode },
//       select: { currencyCode: true },
//     });

//     const currencyCodeId = getCurrencyFromCountryCode?.currencyCode;

//     // Trim and normalize input
//     const trimmedFirstName = firstName.trim();
//     const trimmedLastName = lastName.trim();
//     const normalizedEmail = email.toLowerCase().trim();

//     // Validation schema
//     const registerSchema = {
//       firstName: (value: string) => {
//         if (!value || value.trim().length < 2) {
//           return getTranslation(locale, 'firstNameMin');
//         }
//         if (value.length > 50) {
//           return getTranslation(locale, 'firstNameMax');
//         }
//         return null;
//       },
//       lastName: (value: string) => {
//         if (!value || value.trim().length < 2) {
//           return getTranslation(locale, 'lastNameMin');
//         }
//         if (value.length > 50) {
//           return getTranslation(locale, 'lastNameMax');
//         }
//         return null;
//       },
//       email: (value: string) => {
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!value || !emailRegex.test(value)) {
//           return getTranslation(locale, 'emailInvalid');
//         }
//         if (value.length > 100) {
//           return getTranslation(locale, 'emailMax');
//         }
//         return null;
//       },
//       password: (value: string) => {
//         if (!value || value.length < 8) {
//           return getTranslation(locale, 'passwordMin');
//         }
//         if (value.length > 100) {
//           return getTranslation(locale, 'passwordMax');
//         }
//         return null;
//       },
//     };

//     // Validate field formats
//     const validationErrors = {
//       firstName: registerSchema.firstName(trimmedFirstName),
//       lastName: registerSchema.lastName(trimmedLastName),
//       email: registerSchema.email(normalizedEmail),
//       password: registerSchema.password(password),
//     };

//     const hasErrors = Object.values(validationErrors).some((error) => error !== null);

//     if (hasErrors) {
//       res.status(400).json({
//         success: false,
//         error: getTranslation(locale, 'validationFailed'),
//         code: 'VALIDATION_ERROR',
//         fields: validationErrors,
//       });
//       return;
//     }

//     // Check if user already exists
//     const existingUser = await prisma.userEmail.findUnique({
//       where: { email: normalizedEmail },
//     });

//     if (existingUser) {
//       res.status(409).json({
//         success: false,
//         error: getTranslation(locale, 'accountExists'),
//         code: 'ACCOUNT_EXISTS',
//         message: getTranslation(locale, 'accountExistsMessage'),
//       });
//       return;
//     }

//     // Hash password and generate unique profile name
//     const hashedPassword = await bcrypt.hash(password, 12);
//     const uniqueProfileName = await generateUniqueProfileName(trimmedFirstName, trimmedLastName);

//     // Start transaction
//     const result = await prisma.$transaction(async (prisma) => {
//       const newUser = await prisma.user.create({
//         data: {
//           firstName: trimmedFirstName,
//           lastName: trimmedLastName,
//           profileName: uniqueProfileName,
//           accountType: 'INDEPENDENT',
//           password: hashedPassword,
//           isBusiness: false,
//         },
//       });

//       await prisma.userEmail.create({
//         data: {
//           email: normalizedEmail,
//           userId: newUser.id,
//           type: 'PRIMARY',
//         },
//       });

//       const profile = await prisma.profile.create({
//         data: {
//           userId: newUser.id,
//           profileName: `${trimmedFirstName} ${trimmedLastName}`,
//           isEmployee: false,
//           profileRole: 'SELFEMPLOYED',
//         },
//       });

//       await prisma.profileShiftNotificationSettings.create({
//         data: {
//           profileId: profile.id,
//         },
//       });

//       const business = await prisma.business.create({
//         data: {
//           userId: newUser.id,
//           isActive: true,
//           isSelfEmployed: true,
//           isCompleted: true,
//           profileId: profile.id,
//           currencyCode: currencyCodeId,
//           countryCode,
//         },
//       });

//       await prisma.userPreference.create({
//         data: {
//           userId: newUser.id,
//           selectedProfileId: profile.id,
//         },
//       });

//       const getTimezoneId = await prisma.timezone.findUnique({
//         where: { name: timezone },
//       });

//       const headOfficeBranch = await prisma.branch.create({
//         data: {
//           name: `SELFEMPLOYED`,
//           isPrimary: true,
//           businessId: business.id,
//           timezoneId: getTimezoneId?.id,
//           countryCode,
//         },
//       });

//       await prisma.overtimeRule.create({
//         data: { branchId: headOfficeBranch.id },
//       });

//       await prisma.branchManager.create({
//         data: {
//           branchId: headOfficeBranch.id,
//           profileId: profile.id,
//           isOwner: true,
//           managerStatus: 'ACTIVE',
//           isSelfEmployed: true,
//         },
//       });

//       const newEmployee = await prisma.employee.create({
//         data: {
//           branchId: headOfficeBranch.id,
//           profileId: profile.id,
//         },
//       });

//       await prisma.employeeEmploymentStatus.create({
//         data: {
//           employeeId: newEmployee.id,
//           branchId: headOfficeBranch.id,
//           employmentStatusId: 1,
//           reason: 'Initial account creation',
//           isActive: true,
//         },
//       });

//       return { newUser, profile };
//     });

//     // Generate and send verification token
//     try {
//       const verificationToken = await generateMagicOTBToken(result.newUser.id, normalizedEmail);
//       if (verificationToken?.token && verificationToken?.email) {
//         await sendMagicLinkEmail(verificationToken.email, verificationToken.token, locale);

//         res.status(200).json({
//           success: true,
//           message: getTranslation(locale, 'registrationSuccess'),
//           code: 'REGISTRATION_SUCCESS',
//           data: {
//             userId: result.newUser.id,
//             email: normalizedEmail,
//             emailVerified: false,
//             nextStep: 'email_verification',
//           },
//         });
//       } else {
//         // Registration succeeded but email verification failed
//         res.status(201).json({
//           success: true,
//           message: getTranslation(locale, 'registrationSuccessNoEmail'),
//           code: 'REGISTRATION_SUCCESS_NO_EMAIL',
//           data: {
//             userId: result.newUser.id,
//             email: normalizedEmail,
//             emailVerified: false,
//             warning: getTranslation(locale, 'emailVerificationFailed'),
//           },
//         });
//       }
//     } catch (emailError) {
//       console.error('⚠️ Failed to send verification email:', emailError);
//       // Registration succeeded but email failed
//       res.status(201).json({
//         success: true,
//         message: getTranslation(locale, 'registrationSuccessNoEmail'),
//         code: 'REGISTRATION_SUCCESS_NO_EMAIL',
//         data: {
//           userId: result.newUser.id,
//           email: normalizedEmail,
//           emailVerified: false,
//           warning: getTranslation(locale, 'emailVerificationFailed'),
//         },
//       });
//     }
//   } catch (error: any) {
//     console.error('❌ Error during registration:', error);

//     // Handle specific Prisma errors
//     if (error.code === 'P2002') {
//       // Unique constraint violation
//       res.status(409).json({
//         success: false,
//         error: getTranslation((req.locale as Locale) || 'en', 'duplicateData'),
//         code: 'ACCOUNT_EXISTS',
//         message: getTranslation((req.locale as Locale) || 'en', 'duplicateDataMessage'),
//       });
//       return;
//     }

//     if (error.code === 'P2003') {
//       // Foreign key constraint violation
//       res.status(400).json({
//         success: false,
//         error: getTranslation((req.locale as Locale) || 'en', 'invalidReference'),
//         code: 'INVALID_REFERENCE',
//         message: getTranslation((req.locale as Locale) || 'en', 'invalidReferenceMessage'),
//       });
//       return;
//     }

//     if (error.code === 'P2025') {
//       // Record not found
//       res.status(400).json({
//         success: false,
//         error: getTranslation((req.locale as Locale) || 'en', 'invalidData'),
//         code: 'INVALID_DATA',
//         message: getTranslation((req.locale as Locale) || 'en', 'invalidDataMessage'),
//       });
//       return;
//     }

//     // Generic database errors
//     if (error.code?.startsWith('P')) {
//       res.status(500).json({
//         success: false,
//         error: getTranslation((req.locale as Locale) || 'en', 'databaseError'),
//         code: 'DATABASE_ERROR',
//         message: getTranslation((req.locale as Locale) || 'en', 'databaseErrorMessage'),
//       });
//       return;
//     }

//     // Generic server error
//     res.status(500).json({
//       success: false,
//       error: getTranslation((req.locale as Locale) || 'en', 'serverError'),
//       code: 'SERVER_ERROR',
//       message: getTranslation((req.locale as Locale) || 'en', 'serverErrorMessage'),
//       ...(process.env['NODE_ENV'] === 'development' && {
//         debug: error.message,
//       }),
//     });
//   }
// };

// export default register;
