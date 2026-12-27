import { siteConfig } from '../config';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>{siteConfig.brandName}</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
