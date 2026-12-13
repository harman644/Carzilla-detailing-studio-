import { useState } from 'react';
import { useStudio } from '../context/StudioContext';

interface CarzillaLogoProps {
  size?: 'nav' | 'footer';
}

export function CarzillaLogo({ size = 'nav' }: CarzillaLogoProps) {
  const { studioSettings } = useStudio();
  const [imgFailed, setImgFailed] = useState(false);

  const logoSrc = studioSettings.logoUrl || '/assets/carzilla-logo.png';

  if (!imgFailed) {
    return (
      <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
        <img
          src={logoSrc}
          alt="Carzilla Detailing Studio"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={
            size === 'nav'
              ? 'h-14 w-14 rounded-full object-contain shrink-0'
              : 'h-24 w-24 rounded-full object-contain shrink-0'
          }
        />
        {size === 'nav' && (
          <span className="hidden sm:inline-block font-serif text-lg tracking-[0.2em] uppercase text-[#F4D82E]">
            CARZILLA
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0 font-serif font-semibold tracking-[0.18em] uppercase text-[#F4D82E] text-xl sm:text-2xl">
      CARZILLA DETAILING STUDIO
    </span>
  );
}
