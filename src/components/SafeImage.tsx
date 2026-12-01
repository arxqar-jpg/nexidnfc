import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161619] via-[#0e0e11] to-[#080809] border border-white/10 text-center p-6 ${className}`}
      >
        <div className="w-28 h-[72px] rounded-md border border-white/15 bg-gradient-to-br from-[#232328] to-[#0d0d10] shadow-xl flex items-center justify-center mb-3">
          <div className="w-6 h-4 rounded-sm border border-white/20" />
        </div>
        <span className="text-xs tracking-wide text-[#9A9AA3] max-w-[220px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
