export type Language = 'ru' | 'kz';

export interface SiteConfig {
  /**
   * Configurable brand wordmark displayed in the header and footer.
   * Replace with your final company brand name without modifying components.
   */
  brandName: string;
  city: {
    ru: string;
    kz: string;
  };
  contacts: {
    /**
     * Digits with country code, e.g. "77010000000".
     * Leave empty until your official WhatsApp business number is ready.
     */
    whatsappNumber: string;
    /** Display phone number shown in footer/contacts when configured. */
    displayPhone: string;
    /** Contact email shown in footer/contacts when configured. */
    email: string;
    /** Full Instagram profile URL when configured. */
    instagramUrl: string;
    /** Display handle, e.g. "@yourbrand". */
    instagramHandle: string;
    /** Optional office / pickup address in Astana when configured. */
    address: {
      ru: string;
      kz: string;
    };
  };
  /**
   * Optional HTTP POST endpoint for submitting corporate inquiries directly to a backend or CRM.
   * When empty, the form validates input, compiles a formatted summary, and offers WhatsApp/clipboard export.
   */
  inquiryEndpoint: string;
  /**
   * Configurable delivery summary (do not hardcode unverified transit days).
   */
  delivery: {
    ru: string;
    kz: string;
  };
  /**
   * Configurable product pricing labels. Leave null to show "Узнать стоимость" / "Құнын білу".
   */
  pricing: {
    blackEdition: string | null;
    whiteEdition: string | null;
    corporateGiftEdition: string | null;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'NEXID',
  city: {
    ru: 'Астана, Казахстан',
    kz: 'Астана, Қазақстан',
  },
  contacts: {
    whatsappNumber: '77011074607',
    displayPhone: '+7 701 107 46 07',
    email: '',
    instagramUrl: '',
    instagramHandle: '',
    address: {
      ru: 'г. Астана (самовывоз и доставка согласовываются при заказе)',
      kz: 'Астана қ. (алып кету және жеткізу тапсырыс кезінде келісіледі)',
    },
  },
  inquiryEndpoint: '',
  delivery: {
    ru: 'Доставка по Астане и во все регионы Казахстана согласовывается индивидуально после подтверждения тиража.',
    kz: 'Астана бойынша және Қазақстанның барлық өңірлеріне жеткізу таралым расталғаннан кейін жеке келісіледі.',
  },
  pricing: {
    blackEdition: null,
    whiteEdition: null,
    corporateGiftEdition: null,
  },
};

export function hasConfiguredWhatsApp(config: SiteConfig = siteConfig): boolean {
  return config.contacts.whatsappNumber.replace(/\D/g, '').length >= 10;
}
