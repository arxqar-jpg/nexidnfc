import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Language } from '../config/site';
import type { TranslationSchema } from '../config/translations';

interface NavbarProps {
  brandName: string;
  brandLogo: string;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema['nav'];
}

export function Navbar({ brandName, brandLogo, lang, onLanguageChange, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: t.home },
    { href: '#about', label: t.about },
    { href: '#how-it-works', label: t.howItWorks },
    { href: '#corporate', label: t.corporate },
    { href: '#customizer', label: t.customizer },
    { href: '#faq', label: t.faq },
    { href: '#order', label: t.contacts },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#080809] border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        <a
          href="#hero"
          aria-label={brandName}
          className="inline-flex items-center shrink-0 focus-visible:outline-offset-4"
        >
          <img
            src={brandLogo}
            alt={`${brandName} — NFC Business Card`}
            className="h-11 sm:h-13 w-auto object-contain mix-blend-screen contrast-[1.08] brightness-[0.98] select-none"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-[#A3A3AD]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#F5F5F7] transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-md border border-white/10 bg-[#121215] p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('ru')}
              aria-pressed={lang === 'ru'}
              className={`px-2.5 py-1 text-xs font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 ${
                lang === 'ru'
                  ? 'bg-[#F5F5F7] text-[#080809]'
                  : 'text-[#9A9AA3] hover:text-[#F5F5F7]'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('kz')}
              aria-pressed={lang === 'kz'}
              className={`px-2.5 py-1 text-xs font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 ${
                lang === 'kz'
                  ? 'bg-[#F5F5F7] text-[#080809]'
                  : 'text-[#9A9AA3] hover:text-[#F5F5F7]'
              }`}
            >
              KZ
            </button>
          </div>

          <a
            href="#order"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors whitespace-nowrap shrink-0"
          >
            {t.orderCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/10 bg-[#121215] text-[#F5F5F7] hover:bg-[#1A1A1F] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#0D0D10] border-b border-white/10 px-4 sm:px-6 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-3 text-sm font-medium text-[#D0D0D7] hover:text-white hover:bg-white/[0.04] rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#order"
                onClick={handleLinkClick}
                className="mt-3 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors"
              >
                {t.orderCta}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
