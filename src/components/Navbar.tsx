import { siteConfig } from '../config';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { Logo } from './Logo';

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label={`${siteConfig.brandName}, back to top`}>
          <Logo />
        </a>
        <nav className="navbar__links" aria-label="Main">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="button button--primary button--small"
          href={buildWhatsAppLink('Hi, I would like to know more about JayKar Organics.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
