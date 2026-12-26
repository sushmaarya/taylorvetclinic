import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Taylor Veterinary Clinic',
  loading = 'lazy',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E5EEE9] via-[#EDF2EF] to-[#DCE4DF] text-[#1B4332] px-6 text-center ${className}`}
      >
        <Stethoscope className="w-8 h-8 opacity-65" aria-hidden="true" />
        <span className="font-display text-base font-medium text-[#14201A]">
          {fallbackTitle}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
