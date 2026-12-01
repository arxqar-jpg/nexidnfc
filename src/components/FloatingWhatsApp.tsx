import { MessageCircle } from 'lucide-react';
import type { Language, SiteConfig } from '../config/site';
import type { TranslationSchema } from '../config/translations';
import { buildWhatsAppUrl } from '../utils/inquiry';

interface FloatingWhatsAppProps {
  lang: Language;
  siteConfig: SiteConfig;
  t: TranslationSchema['floatingWhatsapp'];
}

export function FloatingWhatsApp({ lang, siteConfig, t }: FloatingWhatsAppProps) {
  const defaultMsg =
    lang === 'kz'
      ? 'Сәлеметсіз бе! Корпоративтік NFC-визиткалар бойынша ақпарат алғым келеді.'
      : 'Здравствуйте! Интересуют корпоративные NFC-визитки.';

  const whatsappUrl = buildWhatsAppUrl(siteConfig.contacts.whatsappNumber, defaultMsg);

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.ariaLabel}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-full border border-white/20 bg-[#141418]/95 backdrop-blur-md text-xs font-semibold text-[#F5F5F7] shadow-[0_12px_30px_rgba(0,0,0,0.65)] hover:bg-[#1E1E24] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#D4CFC7]" />
        <span>{t.label}</span>
      </a>
    );
  }

  return (
    <a
      href="#order"
      aria-label={t.ariaLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-full border border-white/20 bg-[#141418]/95 backdrop-blur-md text-xs font-semibold text-[#F5F5F7] shadow-[0_12px_30px_rgba(0,0,0,0.65)] hover:bg-[#1E1E24] transition-colors"
    >
      <MessageCircle className="w-4 h-4 text-[#D4CFC7]" />
      <span>{t.label}</span>
    </a>
  );
}
