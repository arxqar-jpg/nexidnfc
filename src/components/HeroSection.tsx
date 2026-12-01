import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Volume2, VolumeX } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { Language } from '../config/site';
import type { MediaConfig } from '../config/media';
import type { TranslationSchema } from '../config/translations';
import { BrandedProductMedia } from './BrandedProductMedia';

interface HeroSectionProps {
  lang: Language;
  media: MediaConfig;
  t: TranslationSchema['hero'];
}

export function HeroSection({ lang, media, t }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const hasVideo = Boolean(media.heroVideoUrl) && !videoFailed;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  useEffect(() => {
    if (videoRef.current && hasVideo) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch(() => {
        // Browser autoplay policy may restrict unmuted playback; keep muted fallback
      });
    }
  }, [isMuted, hasVideo]);

  const handleToggleSound = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
      if (!next) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="scroll-mt-16 relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-[#080809] border-b border-white/[0.08]"
    >
      {/* Subtle architectural ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(255,255,255,0.05),transparent_62%)]"
      />

      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Primary CTAs */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-[13px] font-medium tracking-[0.12em] uppercase text-[#B5B2AA] mb-5"
            >
              {t.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.2rem,3.9vw,3.65rem)] font-semibold tracking-[-0.025em] leading-[1.08] text-[#F5F5F7] text-balance"
            >
              {t.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#C4C4CC] max-w-xl"
            >
              {t.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#order"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors whitespace-nowrap shrink-0"
              >
                {t.primaryCta}
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F5F5F7] border border-white/20 bg-white/[0.04] backdrop-blur-sm rounded-md hover:bg-white/[0.09] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 text-[#B5B2AA]" />
              </a>
            </motion.div>
          </div>

          {/* Right Locked-Ratio Branded Product Showcase (Video or Branded Gift Box Poster) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ scale: mediaScale, y: mediaY }}
            className="lg:col-span-7 order-1 lg:order-2 will-change-transform"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0C0C0F] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
              {hasVideo ? (
                <div className="relative aspect-[16/9]">
                  <video
                    ref={videoRef}
                    src={media.heroVideoUrl}
                    poster={media.heroPoster.src}
                    autoPlay
                    muted={isMuted}
                    loop
                    playsInline
                    onError={() => setVideoFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Branded NEXID corner overlay so uploaded video stays clearly branded */}
                  <div className="pointer-events-none absolute top-4 left-4 bg-[#080809] border border-white/10 rounded-lg px-3 py-1.5">
                    <img
                      src={media.brandLogo}
                      alt="NEXID"
                      className="h-7 w-auto object-contain mix-blend-screen contrast-[1.08] brightness-[0.98]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleSound}
                    aria-label={isMuted ? t.soundOff : t.soundOn}
                    className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-white/15 bg-[#0D0D10]/85 backdrop-blur-md text-xs font-medium text-[#E5E5EA] hover:bg-[#17171C] transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isMuted ? t.soundOff : t.soundOn}</span>
                  </button>
                </div>
              ) : (
                <BrandedProductMedia
                  variant="hero"
                  src={media.heroPoster.src}
                  alt={media.heroPoster.alt[lang]}
                  logoSrc={media.brandLogo}
                  loading="eager"
                />
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
