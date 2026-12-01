import { useState } from 'react';
import { X } from 'lucide-react';
import type { Language, SiteConfig } from '../config/site';
import type { TranslationSchema } from '../config/translations';
import { buildWhatsAppUrl } from '../utils/inquiry';

interface FooterProps {
  lang: Language;
  brandLogo: string;
  onLanguageChange: (lang: Language) => void;
  siteConfig: SiteConfig;
  nav: TranslationSchema['nav'];
  t: TranslationSchema['footer'];
}

export function Footer({
  lang,
  brandLogo,
  onLanguageChange,
  siteConfig,
  nav,
  t,
}: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const whatsappDirectUrl = buildWhatsAppUrl(
    siteConfig.contacts.whatsappNumber,
    lang === 'kz'
      ? 'Сәлеметсіз бе! NFC-визиткалар бойынша кеңес алғым келеді.'
      : 'Здравствуйте! Интересует расчёт стоимости NFC-визиток.'
  );

  const hasAnyContact = Boolean(
    siteConfig.contacts.displayPhone ||
      siteConfig.contacts.email ||
      whatsappDirectUrl ||
      siteConfig.contacts.instagramUrl
  );

  return (
    <footer className="bg-[#080809] text-[#A3A3AD] py-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand & City */}
          <div>
            <a
              href="#hero"
              aria-label={siteConfig.brandName}
              className="inline-flex items-center"
            >
              <img
                src={brandLogo}
                alt={`${siteConfig.brandName} — NFC Business Card`}
                className="h-11 w-auto object-contain mix-blend-screen contrast-[1.08] brightness-[0.98] select-none -ml-2"
              />
            </a>
            <p className="mt-4 text-sm text-[#9A9AA3]">{siteConfig.city[lang]}</p>
            <p className="mt-2 text-xs text-[#7C7C86] leading-relaxed">
              {siteConfig.contacts.address[lang]}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F5F5F7] mb-4">
              {t.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  {nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#corporate" className="hover:text-white transition-colors">
                  {nav.corporate}
                </a>
              </li>
              <li>
                <a href="#customizer" className="hover:text-white transition-colors">
                  {nav.customizer}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {nav.faq}
                </a>
              </li>
            </ul>
          </div>

          {/* Configurable Contact Info */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F5F5F7] mb-4">
              {t.contactsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.contacts.displayPhone && (
                <li>
                  <a
                    href={`tel:${siteConfig.contacts.displayPhone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {siteConfig.contacts.displayPhone}
                  </a>
                </li>
              )}
              {siteConfig.contacts.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contacts.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contacts.email}
                  </a>
                </li>
              )}
              {whatsappDirectUrl && (
                <li>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {siteConfig.contacts.instagramUrl && (
                <li>
                  <a
                    href={siteConfig.contacts.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram {siteConfig.contacts.instagramHandle}
                  </a>
                </li>
              )}
              {!hasAnyContact && (
                <li className="text-xs text-[#7C7C86] leading-relaxed">
                  {t.unconfiguredContactNote}
                </li>
              )}
            </ul>
          </div>

          {/* Language & Legal */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#F5F5F7] mb-4">
              {t.languageTitle}
            </h3>
            <div className="inline-flex items-center rounded-md border border-white/10 bg-[#121215] p-0.5 mb-5">
              <button
                type="button"
                onClick={() => onLanguageChange('ru')}
                className={`px-3 py-1.5 text-xs font-medium rounded-[4px] transition-colors ${
                  lang === 'ru'
                    ? 'bg-[#F5F5F7] text-[#080809]'
                    : 'text-[#9A9AA3] hover:text-white'
                }`}
              >
                Русский
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('kz')}
                className={`px-3 py-1.5 text-xs font-medium rounded-[4px] transition-colors ${
                  lang === 'kz'
                    ? 'bg-[#F5F5F7] text-[#080809]'
                    : 'text-[#9A9AA3] hover:text-white'
                }`}
              >
                Қазақша
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-xs text-[#9A9AA3] underline underline-offset-4 hover:text-white transition-colors"
              >
                {t.privacyLink}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7C7C86]">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. {t.rights}
          </p>
          <p>{siteConfig.city[lang]}</p>
        </div>
      </div>

      {/* Privacy Policy Dialog */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121216] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <h3 id="privacy-modal-title" className="text-lg font-semibold text-[#F5F5F7]">
                {t.privacyTitle}
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={t.closeModal}
                className="p-1.5 rounded-md text-[#9A9AA3] hover:text-white hover:bg-white/[0.06]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#B8B8C2]">
              {t.privacyBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2.5 rounded-md bg-[#F5F5F7] text-[#080809] text-xs font-semibold hover:bg-[#E2DFD9] transition-colors"
              >
                {t.closeModal}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
