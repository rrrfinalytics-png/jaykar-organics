import { siteConfig } from '../config';
import { Logo } from './Logo';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"
      />
    </svg>
  );
}

export function Footer() {
  const { instagram, facebook } = siteConfig.socials;

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />

        <nav className="footer__social" aria-label="Social media">
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="JayKar Organics on Instagram">
              <InstagramIcon />
            </a>
          )}
          {facebook && (
            <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="JayKar Organics on Facebook">
              <FacebookIcon />
            </a>
          )}
        </nav>

        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}