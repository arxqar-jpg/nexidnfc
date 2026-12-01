import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { mediaConfig } from './config/media';
import { siteConfig, type Language } from './config/site';
import { translations } from './config/translations';
import {
  resolveCustomizerQuantity,
  type CardColor,
  type CustomizerConfig,
  type PackagingType,
} from './utils/inquiry';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhatIsNfcSection } from './components/WhatIsNfcSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BenefitsSection } from './components/BenefitsSection';
import { CollectionSection } from './components/CollectionSection';
import { CorporateGiftingSection } from './components/CorporateGiftingSection';
import { CardCustomizerSection } from './components/CardCustomizerSection';
import { DigitalProfileSection } from './components/DigitalProfileSection';
import { ComparisonSection } from './components/ComparisonSection';
import { OrderProcessSection } from './components/OrderProcessSection';
import { FaqSection } from './components/FaqSection';
import { OrderFormSection } from './components/OrderFormSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const LANG_STORAGE_KEY = 'nfc_site_language';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ru' || saved === 'kz') {
      return saved;
    }
  } catch {
    // localStorage unavailable
  }
  return 'ru';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  const [customizerConfig, setCustomizerConfig] = useState<CustomizerConfig>({
    cardColor: 'black',
    packaging: 'giftBox',
    quantityPreset: '50',
    customQuantity: '',
    ownerName: '',
    ownerTitle: '',
    logoSize: 80,
    logoPosition: 'center',
    hasLogo: true,
    logoFileName: 'NEXID Official Logo',
  });

  const [attachedCustomizer, setAttachedCustomizer] = useState<CustomizerConfig | null>(null);
  const [orderPrefill, setOrderPrefill] = useState<{
    cardColor: CardColor;
    packaging: PackagingType;
    quantity: string;
    nonce: number;
  }>({
    cardColor: 'black',
    packaging: 'giftBox',
    quantity: '50',
    nonce: 0,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = translations[lang];

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCollectionPreset = (
    cardColor: CardColor,
    packaging: PackagingType,
    targetSection: 'customizer' | 'order'
  ) => {
    const nextConfig: CustomizerConfig = {
      ...customizerConfig,
      cardColor,
      packaging,
    };
    setCustomizerConfig(nextConfig);

    if (targetSection === 'customizer') {
      scrollToElement('customizer');
    } else {
      const resolvedQty = resolveCustomizerQuantity(
        nextConfig.quantityPreset,
        nextConfig.customQuantity
      );
      setAttachedCustomizer(nextConfig);
      setOrderPrefill((prev) => ({
        cardColor,
        packaging,
        quantity: resolvedQty,
        nonce: prev.nonce + 1,
      }));
      scrollToElement('order');
    }
  };

  const handleRequestQuoteFromCustomizer = (config: CustomizerConfig) => {
    const resolvedQty = resolveCustomizerQuantity(config.quantityPreset, config.customQuantity);
    setAttachedCustomizer(config);
    setOrderPrefill((prev) => ({
      cardColor: config.cardColor,
      packaging: config.packaging,
      quantity: resolvedQty,
      nonce: prev.nonce + 1,
    }));
    scrollToElement('order');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080809] text-[#F5F5F7]">
        <Navbar
          brandName={siteConfig.brandName}
          brandLogo={mediaConfig.brandLogo}
          lang={lang}
          onLanguageChange={setLang}
          t={t.nav}
        />

        <main>
          <HeroSection lang={lang} media={mediaConfig} t={t.hero} />
          <WhatIsNfcSection lang={lang} media={mediaConfig} t={t.about} />
          <HowItWorksSection
            lang={lang}
            brandName={siteConfig.brandName}
            brandLogo={mediaConfig.brandLogo}
            t={t.howItWorks}
          />
          <BenefitsSection t={t.benefits} />
          <CollectionSection
            lang={lang}
            media={mediaConfig}
            pricing={siteConfig.pricing}
            t={t.collection}
            onSelectPreset={handleSelectCollectionPreset}
          />
          <CorporateGiftingSection lang={lang} media={mediaConfig} t={t.corporate} />
          <CardCustomizerSection
            brandLogo={mediaConfig.brandLogo}
            config={customizerConfig}
            onChange={setCustomizerConfig}
            onRequestQuote={handleRequestQuoteFromCustomizer}
            t={t.customizer}
          />
          <DigitalProfileSection t={t.digitalProfile} />
          <ComparisonSection t={t.comparison} />
          <OrderProcessSection deliveryNote={siteConfig.delivery[lang]} t={t.process} />
          <FaqSection t={t.faq} />
          <OrderFormSection
            lang={lang}
            siteConfig={siteConfig}
            attachedCustomizer={attachedCustomizer}
            prefillValues={orderPrefill}
            onClearCustomizer={() => setAttachedCustomizer(null)}
            t={t.orderForm}
          />
          <FinalCtaSection lang={lang} media={mediaConfig} t={t.finalCta} />
        </main>

        <Footer
          lang={lang}
          brandLogo={mediaConfig.brandLogo}
          onLanguageChange={setLang}
          siteConfig={siteConfig}
          nav={t.nav}
          t={t.footer}
        />

        <FloatingWhatsApp lang={lang} siteConfig={siteConfig} t={t.floatingWhatsapp} />
      </div>
    </MotionConfig>
  );
}
