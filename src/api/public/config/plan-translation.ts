// config/plan-translations.ts
export type Locale = 'en' | 'ar' | 'fr' | 'tr' | 'es' | 'de';

export interface TranslatedPlan {
  name: string;
  description: string;
  features: {
    core: string[];
  };
}

export const planTranslations: Record<Locale, Record<string, TranslatedPlan>> = {
  en: {
    independent: {
      name: 'Independent',
      description: 'For independent workers and freelancers tracking their own hours',
      features: {
        core: [
          'Time tracking',
          'Personal profile',
          'Mobile app access',
          'Hour and earnings tracking',
          'Work history export',
        ],
      },
    },
    starter: {
      name: 'Starter',
      description: 'Perfect for small businesses getting started with employee management',
      features: {
        core: [
          'Time tracking',
          'Employee profiles',
          'Mobile app access',
          '30 days grace period for every new hire',
          'Email support',
        ],
      },
    },
    enterprise: {
      name: 'Enterprise',
      description: 'Custom solution for larger organizations with advanced needs',
      features: {
        core: [
          'Custom employee limits',
          'Custom branch limits',
          'Advanced workforce management',
          'Custom onboarding',
          'Priority support',
          'Custom pricing',
        ],
      },
    },
  },
  tr: {
    independent: {
      name: 'Bağımsız',
      description: 'Kendi saatlerini takip eden bağımsız çalışanlar ve serbest meslek sahipleri için',
      features: {
        core: [
          'Zaman takibi',
          'Kişisel profil',
          'Mobil uygulama erişimi',
          'Saat ve kazanç takibi',
          'Çalışma geçmişi dışa aktarma',
        ],
      },
    },
    starter: {
      name: 'Başlangıç',
      description: 'Çalışan yönetimine yeni başlayan küçük işletmeler için mükemmel',
      features: {
        core: [
          'Zaman takibi',
          'Çalışan profilleri',
          'Mobil uygulama erişimi',
          'Her yeni çalışan için 30 gün ödeme kolaylığı',
          'E-posta desteği',
        ],
      },
    },
    enterprise: {
      name: 'Kurumsal',
      description: 'İleri düzey ihtiyaçları olan büyük kuruluşlar için özel çözüm',
      features: {
        core: [
          'Özel çalışan limitleri',
          'Özel şube limitleri',
          'Gelişmiş iş gücü yönetimi',
          'Özel onboarding',
          'Öncelikli destek',
          'Özel fiyatlandırma',
        ],
      },
    },
  },
  ar: {
    independent: {
      name: 'مستقل',
      description: 'للعمال المستقلين والعاملين لحسابهم الخاص الذين يتتبعون ساعات عملهم',
      features: {
        core: [
          'تتبع الوقت',
          'الملف الشخصي',
          'الوصول عبر التطبيق المحمول',
          'تتبع الساعات والأرباح',
          'تصدير سجل العمل',
        ],
      },
    },
    starter: {
      name: 'مبتدئ',
      description: 'مثالي للشركات الصغيرة التي تبدأ في إدارة الموظفين',
      features: {
        core: [
          'تتبع الوقت',
          'ملفات الموظفين',
          'الوصول عبر التطبيق المحمول',
          'فترة سماح 30 يوم لكل موظف جديد',
          'الدعم عبر البريد الإلكتروني',
        ],
      },
    },
    enterprise: {
      name: 'مؤسسي',
      description: 'حل مخصص للمؤسسات الكبيرة ذات الاحتياجات المتقدمة',
      features: {
        core: [
          'حدود موظفين مخصصة',
          'حدود فروع مخصصة',
          'إدارة متقدمة للقوى العاملة',
          'إعداد مخصص',
          'دعم ذو أولوية',
          'تسعير مخصص',
        ],
      },
    },
  },
  fr: {
    independent: {
      name: 'Indépendant',
      description: "Pour les travailleurs indépendants et les freelances qui suivent leurs heures de travail",
      features: {
        core: [
          "Suivi du temps",
          'Profil personnel',
          "Accès à l'application mobile",
          "Suivi des heures et des revenus",
          "Export de l'historique de travail",
        ],
      },
    },
    starter: {
      name: 'Démarrage',
      description: "Parfait pour les petites entreprises qui commencent à gérer leurs employés",
      features: {
        core: [
          "Suivi du temps",
          'Profils des employés',
          "Accès à l'application mobile",
          'Période de grâce de 30 jours pour chaque nouvelle embauche',
          'Support par e-mail',
        ],
      },
    },
    enterprise: {
      name: 'Entreprise',
      description: "Solution personnalisée pour les grandes organisations ayant des besoins avancés",
      features: {
        core: [
          'Limites personnalisées des employés',
          'Limites personnalisées des succursales',
          'Gestion avancée de la main-d\'œuvre',
          'Intégration personnalisée',
          'Support prioritaire',
          'Tarification personnalisée',
        ],
      },
    },
  },
  es: {
    independent: {
      name: 'Independiente',
      description: 'Para trabajadores independientes y autónomos que registran sus propias horas',
      features: {
        core: [
          'Registro de tiempo',
          'Perfil personal',
          'Acceso a la aplicación móvil',
          'Registro de horas y ganancias',
          'Exportación de historial laboral',
        ],
      },
    },
    starter: {
      name: 'Inicial',
      description: 'Perfecto para pequeñas empresas que comienzan con la gestión de empleados',
      features: {
        core: [
          'Registro de tiempo',
          'Perfiles de empleados',
          'Acceso a la aplicación móvil',
          '30 días de gracia para cada nueva contratación',
          'Soporte por correo electrónico',
        ],
      },
    },
    enterprise: {
      name: 'Empresa',
      description: 'Solución personalizada para organizaciones más grandes con necesidades avanzadas',
      features: {
        core: [
          'Límites personalizados de empleados',
          'Límites personalizados de sucursales',
          'Gestión avanzada de fuerza laboral',
          'Incorporación personalizada',
          'Soporte prioritario',
          'Precios personalizados',
        ],
      },
    },
  },
  de: {
    independent: {
      name: 'Unabhängig',
      description: 'Für freiberuflich Tätige und Selbstständige, die ihre eigenen Stunden erfassen',
      features: {
        core: [
          'Zeiterfassung',
          'Persönliches Profil',
          'Mobile App Zugriff',
          'Stunden- und Verdienstverfolgung',
          'Arbeitsverlauf exportieren',
        ],
      },
    },
    starter: {
      name: 'Start',
      description: 'Perfekt für kleine Unternehmen, die mit der Mitarbeiterverwaltung beginnen',
      features: {
        core: [
          'Zeiterfassung',
          'Mitarbeiterprofile',
          'Mobile App Zugriff',
          '30 Tage Zahlungsaufschub für jede Neueinstellung',
          'E-Mail-Support',
        ],
      },
    },
    enterprise: {
      name: 'Unternehmen',
      description: 'Benutzerdefinierte Lösung für größere Organisationen mit fortgeschrittenen Anforderungen',
      features: {
        core: [
          'Benutzerdefinierte Mitarbeiterlimits',
          'Benutzerdefinierte Filiallimits',
          'Fortschrittliches Personalmanagement',
          'Benutzerdefiniertes Onboarding',
          'Prioritäts-Support',
          'Benutzerdefinierte Preisgestaltung',
        ],
      },
    },
  },
};

export function getTranslatedPlan(planName: string, locale: Locale): TranslatedPlan {
  const planKey = planName.toLowerCase();
  const translation = planTranslations[locale]?.[planKey];
  
  if (!translation) {
    return planTranslations.en[planKey] || {
      name: planName,
      description: '',
      features: { core: [] },
    };
  }
  
  return translation;
}