import { useState } from 'react';
import { siteConfig } from '../config';
import { assetUrl } from '../utils/assets';

interface LogoProps {
  variant?: 'small' | 'large';
}

// Shows the logo from public/images/jaykar-logo.png. If that file is missing,
// it falls back to a text wordmark so the header never looks empty.
export function Logo({ variant = 'small' }: LogoProps) {
  const [missing, setMissing] = useState(false);
  const className = `logo logo--${variant}`;

  if (missing) {
    return (
      <span className={`${className} logo--fallback`} role="img" aria-label={siteConfig.brandName}>
        <span className="logo__name">JayKar</span>
        <span className="logo__sub">Organics</span>
      </span>
    );
  }

  return (
    <img
      className={className}
      src={assetUrl(siteConfig.logoPath)}
      alt={siteConfig.brandName}
      onError={() => setMissing(true)}
    />
  );
}
