import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  Share2,
  SmartphoneNfc,
  Wifi,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Language } from '../config/site';
import type { TranslationSchema } from '../config/translations';
import { downloadVCardFile } from '../utils/vcard';

interface HowItWorksSectionProps {
  lang: Language;
  brandName: string;
  brandLogo: string;
  t: TranslationSchema['howItWorks'];
}

type DemoPhase = 'idle' | 'approaching' | 'notification' | 'profile';

export function HowItWorksSection({ lang, brandName, brandLogo, t }: HowItWorksSectionProps) {
  const [phase, setPhase] = useState<DemoPhase>('idle');
  const [contactSaved, setContactSaved] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const clearScheduled = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleStartSimulation = () => {
    clearScheduled();
    setContactSaved(false);
    setActionNotice(null);
    setPhase('approaching');

    timerRef.current = window.setTimeout(() => {
      setPhase('notification');
    }, 900);
  };

  const handleOpenNotification = () => {
    clearScheduled();
    setPhase('profile');
  };

  const handleReset = () => {
    clearScheduled();
    setPhase('idle');
    setContactSaved(false);
    setActionNotice(null);
  };

  const handleSaveDemoVCard = () => {
    downloadVCardFile(
      {
        fullName: t.demoProfile.name,
        firstName: 'Тимур',
        lastName: 'Асанов',
        organization: t.demoProfile.company,
        title: t.demoProfile.role,
        phone: t.demoProfile.phoneValue,
        email: t.demoProfile.emailValue,
        website: `https://${t.demoProfile.websiteValue}`,
        city: lang === 'kz' ? 'Астана' : 'Астана',
        country: lang === 'kz' ? 'Қазақстан' : 'Казахстан',
        note: t.demoNotice,
      },
      'demo-nfc-card.vcf'
    );
    setContactSaved(true);
    setActionNotice(t.demoProfile.savedFeedback);
  };

  const activeStepIndex =
    phase === 'idle' ? -1 : phase === 'approaching' ? 0 : phase === 'notification' ? 1 : 2;

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 py-20 lg:py-28 bg-[#0B0B0D] border-b border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8E98] mb-4">
            {t.eyebrow}
          </p>
          <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F5F5F7] text-balance">
            {t.headline}
          </h2>
          <p className="mt-4 text-base text-[#B8B8C2] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Steps & Simulation Trigger */}
          <div className="lg:col-span-6 space-y-5">
            {t.steps.map((step, index) => {
              const isActive = activeStepIndex === index;
              const isPassed = activeStepIndex > index;

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => {
                    clearScheduled();
                    setActionNotice(null);
                    if (index === 0) setPhase('approaching');
                    if (index === 1) setPhase('notification');
                    if (index === 2) setPhase('profile');
                  }}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full text-left p-6 rounded-xl border transition-colors ${
                    isActive
                      ? 'bg-[#17171C] border-white/25'
                      : isPassed
                        ? 'bg-[#121216] border-white/15'
                        : 'bg-[#101013] border-white/[0.07] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-mono text-sm tabular-nums pt-0.5 transition-colors ${
                        isActive ? 'text-[#F5F5F7]' : 'text-[#7C7C86]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F5F5F7]">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A3A3AD]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleStartSimulation}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors whitespace-nowrap shrink-0"
              >
                <SmartphoneNfc className="w-4 h-4" />
                <span>{t.tryButton}</span>
              </button>

              {phase !== 'idle' && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#C4C4CC] border border-white/15 rounded-md hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.resetButton}</span>
                </button>
              )}
            </div>

            <p className="text-xs text-[#8E8E98] leading-relaxed">{t.demoNotice}</p>
          </div>

          {/* Interactive Smartphone & Animated Physical NFC Card */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[390px] mx-auto pt-10 pb-4">
              {/* Animated Physical NFC Card */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={
                  phase === 'approaching'
                    ? { y: 12, x: 0, rotate: -4, opacity: 1, scale: 1 }
                    : phase === 'notification'
                      ? { y: -14, x: 24, rotate: -8, opacity: 0.9, scale: 0.94 }
                      : phase === 'profile'
                        ? { y: -26, x: 32, rotate: -10, opacity: 0, scale: 0.9 }
                        : { y: -20, x: -16, rotate: -6, opacity: 0.92, scale: 0.96 }
                }
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 mx-auto mb-[-34px] w-[224px] h-[141px] rounded-xl border border-white/20 bg-gradient-to-br from-[#232328] via-[#121215] to-[#080809] shadow-[0_24px_48px_rgba(0,0,0,0.7)] p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-end">
                  <Wifi className="w-3.5 h-3.5 text-[#D4CFC7] rotate-90" />
                </div>
                <div className="flex items-center justify-center my-auto">
                  <img
                    src={brandLogo}
                    alt={brandName}
                    className="h-12 w-auto object-contain mix-blend-screen contrast-[1.08] brightness-[0.98]"
                  />
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-[10px] text-[#9A9AA3] tracking-wider uppercase">
                    Black Edition
                  </span>
                  <span className="w-6 h-4 rounded-[3px] border border-white/15 bg-white/[0.04]" />
                </div>
              </motion.div>

              {/* Smartphone Hardware Frame */}
              <div className="relative z-10 rounded-[34px] border border-white/20 bg-[#0F0F12] p-3 shadow-[0_32px_80px_rgba(0,0,0,0.8)]">
                <div className="rounded-[26px] bg-[#141418] border border-white/[0.07] min-h-[490px] flex flex-col justify-between overflow-hidden relative">
                  {/* Dynamic Notch / NFC Reader Zone */}
                  <div className="pt-3 px-5 pb-2 flex flex-col items-center">
                    <div className="w-24 h-5 rounded-full bg-[#080809] border border-white/10 flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#25252C]" />
                    </div>
                    <p className="mt-3 text-[11px] text-[#8E8E98] text-center">
                      {phase === 'idle' && t.phoneStatusIdle}
                      {phase === 'approaching' && t.phoneStatusDetecting}
                      {phase === 'notification' && t.phoneStatusNotification}
                      {phase === 'profile' && t.phoneStatusProfile}
                    </p>
                  </div>

                  {/* Screen Content Area */}
                  <div className="flex-1 px-4 pb-5 flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      {(phase === 'idle' || phase === 'approaching') && (
                        <motion.div
                          key="lockscreen"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="my-auto text-center py-10"
                        >
                          <p className="font-mono text-4xl font-light tracking-tight text-[#F5F5F7] tabular-nums">
                            14:30
                          </p>
                          <p className="mt-2 text-xs text-[#8E8E98]">
                            {lang === 'kz' ? 'Астана · Сейсенбі' : 'Астана · Вторник'}
                          </p>

                          <div className="mt-10 mx-auto w-16 h-16 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center">
                            <SmartphoneNfc
                              className={`w-7 h-7 transition-colors ${
                                phase === 'approaching' ? 'text-[#F5F5F7]' : 'text-[#7C7C86]'
                              }`}
                            />
                          </div>
                        </motion.div>
                      )}

                      {phase === 'notification' && (
                        <motion.div
                          key="notification"
                          initial={{ opacity: 0, y: -16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="my-auto py-8"
                        >
                          <button
                            type="button"
                            onClick={handleOpenNotification}
                            className="w-full text-left p-4 rounded-2xl bg-[#1E1E24] border border-white/25 hover:bg-[#25252D] transition-colors shadow-lg"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-lg bg-[#F5F5F7] text-[#080809] flex items-center justify-center shrink-0">
                                  <Wifi className="w-4 h-4 rotate-90" />
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-[#F5F5F7]">
                                    {t.notificationTitle}
                                  </p>
                                  <p className="text-xs text-[#A3A3AD] mt-0.5">
                                    {t.notificationBody}
                                  </p>
                                </div>
                              </div>
                              <span className="text-xs font-semibold text-[#E5E2DC] px-2.5 py-1 rounded bg-white/10 shrink-0">
                                {t.tapToOpen}
                              </span>
                            </div>
                          </button>
                        </motion.div>
                      )}

                      {phase === 'profile' && (
                        <motion.div
                          key="profile"
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="pt-2 space-y-3"
                        >
                          <div className="text-center pb-2 border-b border-white/[0.08]">
                            <p className="text-[10px] tracking-wider uppercase text-[#8E8E98]">
                              {t.demoBadge}
                            </p>
                            <h4 className="mt-1.5 text-base font-semibold text-[#F5F5F7]">
                              {t.demoProfile.name}
                            </h4>
                            <p className="text-xs text-[#B8B8C2] mt-0.5">{t.demoProfile.role}</p>
                            <p className="text-[11px] text-[#8E8E98] mt-0.5">
                              {t.demoProfile.company} · {t.demoProfile.city}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={handleSaveDemoVCard}
                            className="w-full py-2.5 px-4 rounded-lg bg-[#F5F5F7] text-[#080809] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#E2DFD9] transition-colors"
                          >
                            {contactSaved ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>{t.demoProfile.savedFeedback}</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-4 h-4" />
                                <span>{t.demoProfile.saveContact}</span>
                              </>
                            )}
                          </button>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setActionNotice(t.demoProfile.actionCallMsg)}
                              className="py-2.5 px-3 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-medium text-[#E5E5EA] hover:bg-white/[0.1] transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Phone className="w-3.5 h-3.5 shrink-0" />
                              <span>{t.demoProfile.callBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setActionNotice(t.demoProfile.actionWriteMsg)}
                              className="py-2.5 px-3 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-medium text-[#E5E5EA] hover:bg-white/[0.1] transition-colors flex items-center justify-center gap-1.5"
                            >
                              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                              <span>{t.demoProfile.writeBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setActionNotice(t.demoProfile.actionSocialsMsg)}
                              className="col-span-2 py-2.5 px-3 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-medium text-[#E5E5EA] hover:bg-white/[0.1] transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Share2 className="w-3.5 h-3.5 shrink-0" />
                              <span>{t.demoProfile.socialsBtn}</span>
                            </button>
                          </div>

                          <div className="space-y-1.5 text-[11px] text-[#C4C4CC] pt-1">
                            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                              <span className="flex items-center gap-2 text-[#8E8E98]">
                                <Phone className="w-3 h-3" />
                                {t.demoProfile.phoneLabel}
                              </span>
                              <span className="tabular-nums">{t.demoProfile.phoneValue}</span>
                            </div>
                            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                              <span className="flex items-center gap-2 text-[#8E8E98]">
                                <Mail className="w-3 h-3" />
                                {t.demoProfile.emailLabel}
                              </span>
                              <span>{t.demoProfile.emailValue}</span>
                            </div>
                            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                              <span className="flex items-center gap-2 text-[#8E8E98]">
                                <Globe className="w-3 h-3" />
                                {t.demoProfile.websiteLabel}
                              </span>
                              <span>{t.demoProfile.websiteValue}</span>
                            </div>
                          </div>

                          {actionNotice && (
                            <p
                              role="status"
                              className="text-[11px] leading-snug text-[#E5E2DC] bg-white/[0.06] border border-white/15 rounded-lg p-2.5"
                            >
                              {actionNotice}
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Home indicator */}
                  <div className="pb-2.5 pt-1 flex justify-center">
                    <div className="w-28 h-1 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
