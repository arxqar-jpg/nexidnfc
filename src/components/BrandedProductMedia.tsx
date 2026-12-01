import { SafeImage } from './SafeImage';

export type BrandedMediaVariant = 'hero' | 'black' | 'white' | 'corporate' | 'tap';

interface BrandedProductMediaProps {
  variant: BrandedMediaVariant;
  src: string;
  alt: string;
  logoSrc: string;
  loading?: 'eager' | 'lazy';
  className?: string;
  imageClassName?: string;
}

export function BrandedProductMedia({
  variant,
  src,
  alt,
  logoSrc,
  loading = 'lazy',
  className = '',
  imageClassName = '',
}: BrandedProductMediaProps) {
  const aspectClass = variant === 'hero' ? 'aspect-[16/9]' : 'aspect-[4/3]';

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        loading={loading}
        className={`w-full h-full object-cover ${imageClassName}`}
      />

      {variant === 'hero' && (
        <>
          {/* Subtle silver NEXID branding on the open suede box lid */}
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute mix-blend-screen contrast-[1.08] brightness-[0.98] opacity-45"
            style={{
              left: '40.5%',
              top: '8.5%',
              width: '21%',
              transform: 'perspective(900px) rotateX(22deg) rotateZ(11deg) skewX(-6deg)',
            }}
          />
          {/* Crisp NEXID branding centered on the matte black NFC card inside the box */}
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute mix-blend-screen contrast-[1.08] brightness-[0.98] opacity-90"
            style={{
              left: '36.8%',
              top: '44%',
              width: '26%',
              transform:
                'perspective(900px) rotateX(34deg) rotateY(-10deg) rotateZ(18deg) skewX(-16deg)',
            }}
          />
        </>
      )}

      {variant === 'black' && (
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute mix-blend-screen contrast-[1.08] brightness-[0.98] opacity-95"
          style={{
            left: '30.5%',
            top: '38%',
            width: '39%',
            transform:
              'perspective(900px) rotateX(28deg) rotateY(-8deg) rotateZ(12deg) skewX(-10deg)',
          }}
        />
      )}

      {variant === 'white' && (
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute invert mix-blend-multiply opacity-90 contrast-150 brightness-110"
          style={{
            left: '32%',
            top: '39%',
            width: '37%',
            transform:
              'perspective(900px) rotateX(32deg) rotateY(10deg) rotateZ(-20deg) skewX(14deg)',
          }}
        />
      )}

      {variant === 'corporate' && (
        <>
          {/* NEXID logo on the NFC card inside the suede tray */}
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute mix-blend-screen contrast-[1.08] brightness-[0.98] opacity-90"
            style={{
              left: '27.5%',
              top: '47%',
              width: '24%',
              transform:
                'perspective(900px) rotateX(34deg) rotateY(12deg) rotateZ(-17deg) skewX(12deg)',
            }}
          />
          {/* NEXID logo on the matte black outer presentation box lid */}
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute mix-blend-screen contrast-[1.08] brightness-[0.98] opacity-75"
            style={{
              left: '62.5%',
              top: '26.5%',
              width: '24%',
              transform:
                'perspective(900px) rotateX(36deg) rotateY(-12deg) rotateZ(24deg) skewX(-16deg)',
            }}
          />
        </>
      )}

      {variant === 'tap' && (
        <img
          src={logoSrc}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute mix-blend-screen contrast-[1.08] brightness-[0.98] opacity-80"
          style={{
            left: '47.5%',
            top: '42.5%',
            width: '19%',
            transform: 'perspective(900px) rotateX(24deg) rotateZ(13deg) skewX(-8deg)',
          }}
        />
      )}
    </div>
  );
}
