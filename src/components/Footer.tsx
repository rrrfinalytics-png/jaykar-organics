import { siteConfig } from '../config';
import { Logo } from './Logo';

export function Footer() {
  const { instagram, facebook } = siteConfig.socials;

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />

        <nav className="footer__social" aria-label="Social media">
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          {facebook && (
            <a href={facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          )}
        </nav>

        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}