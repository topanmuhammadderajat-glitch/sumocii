import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Sumoci Kitchen',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF0EA] via-[#F2E2D8] to-[#DCE35B]/30 p-6 text-center text-[#241C18] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-75"
        >
          <path
            d="M8 24C8 16.268 13.373 10 20 10C26.627 10 32 16.268 32 24C32 27.866 28.866 30 20 30C11.134 30 8 27.866 8 24Z"
            fill="#E85535"
            fillOpacity="0.18"
            stroke="#241C18"
            strokeWidth="1.75"
          />
          <circle cx="16.5" cy="20.5" r="1.5" fill="#241C18" />
          <circle cx="23.5" cy="20.5" r="1.5" fill="#241C18" />
        </svg>
        <span className="font-display text-sm font-bold tracking-tight">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
