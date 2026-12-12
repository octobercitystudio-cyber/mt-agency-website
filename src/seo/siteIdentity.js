import { englishPages } from './englishPages.js';
export const SITE_URL = 'https://multitaskagency.com';

export const siteIdentity = {
  name: 'Multi Task Agency',
  alternateName: ['MT Agency', 'multitaskagency.com'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/brand/gold/mt-agency-logo.webp`,
  email: 'info@multitaskagency.com',
  telephone: '+201114466646',
  secondaryTelephone: '+201094084424',
  address: {
    ar: 'مدينة 6 أكتوبر، الجيزة، مصر',
    en: '6th of October City, Giza, Egypt',
    locality: '6th of October City',
    region: 'Giza',
    country: 'EG',
  },
};

export const organizationId = `${SITE_URL}/#organization`;
export const websiteId = `${SITE_URL}/#website`;

export const formatPageTitle = title => title.includes(siteIdentity.name) ? title : `${title} | ${siteIdentity.name}`;

export const publicPageDescriptions = {
  '/': {
    ar: 'Multi Task Agency تقدم خدمات الإنتاج الإعلامي وصناعة المحتوى والتسويق الرقمي وتصميم المواقع والبرمجيات من مدينة 6 أكتوبر، الجيزة.',
    en: englishPages['/'].description,
  },
  '/services/': {
    ar: 'خدمات تصوير المحتوى التعليمي والريلز والإعلانات والبودكاست، وتغطية الفعاليات والمونتاج والجرافيكس وتصميم الهوية والمواقع والبرمجيات من 6 أكتوبر.',
    en: englishPages['/services/'].description,
  },
  '/about/': {
    ar: 'تعرف على Multi Task Agency في 6 أكتوبر: فريق للإنتاج الإعلامي والتسويق الرقمي والمونتاج والتصميم وتطوير المواقع والبرمجيات، بنطاق عمل وتسليمات واضحة.',
    en: englishPages['/about/'].description,
  },
  '/portfolio/': {
    ar: 'شاهد نماذج أعمال Multi Task Agency في تصوير الفيديو والريلز والبودكاست والتصميم وتطوير المواقع، واختر الخدمة المناسبة لمشروعك.',
    en: englishPages['/portfolio/'].description,
  },
  '/studios/': {
    ar: 'تعرف على استديوهات Multi Task Agency في أكتوبر وميدان لبنان والقاهرة الجديدة، وخيارات تصوير المحتوى التعليمي والبودكاست وطريقة الحجز.',
    en: englishPages['/studios/'].description,
  },
  '/contact/': {
    ar: 'تواصل مع Multi Task Agency في 6 أكتوبر لطلب عرض سعر للتصوير والمونتاج والتصميم والتسويق والمواقع والبرمجيات. اتصل على 01114466646 أو أرسل تفاصيل مشروعك.',
    en: englishPages['/contact/'].description,
  },
};

