import { getPrisma } from 'src/db/prisma.service';
import { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';
import { EmploymentType } from '@prisma/client';

// Translation object for reason and notes
const translations = {
  en: {
    reason: 'Default employment type created during registration',
    notes: 'Automatically assigned FULLTIME as default.',
  },
  fr: {
    reason: "Type d'emploi par défaut créé lors de l'inscription",
    notes: 'FULLTIME automatiquement attribué par défaut.',
  },
  ar: {
    reason: 'تم إنشاء نوع التوظيف الافتراضي أثناء التسجيل',
    notes: 'تم تعيين دوام كامل (FULLTIME) تلقائياً كإعداد افتراضي.',
  },
  tr: {
    reason: 'Kayıt sırasında varsayılan istihdam türü oluşturuldu',
    notes: 'Varsayılan olarak otomatik olarak TAM ZAMANLI (FULLTIME) atandı.',
  },
  es: {
    reason: 'Tipo de empleo predeterminado creado durante el registro',
    notes: 'Automáticamente asignado TIEMPO COMPLETO (FULLTIME) como predeterminado.',
  },
  de: {
    reason: 'Standardbeschäftigungsart bei der Registrierung erstellt',
    notes: 'Automatisch VOLLZEIT (FULLTIME) als Standard zugewiesen.',
  },
};

export const createDefaultEmploymentType = async (
  employeeId: string,
  locale: Locale,
  managerId?: string | null,
) => {
  const prisma = await getPrisma();

  const existing = await prisma.employeeEmploymentType.findFirst({
    where: {
      employeeId,
      isActive: true,
    },
  });

  if (existing) {
    return existing;
  }

  const oneYearFromNow = new Date();
  oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);

  const employmentType = await prisma.employeeEmploymentType.create({
    data: {
      employeeId,
      employmentType: EmploymentType.FULLTIME,
      isActive: true,
      startOn: new Date(),
      endBy: oneYearFromNow,
    },
  });

  return employmentType;
};
