import { siteConfig } from '../config';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="section__title">Contact</h2>
        <ul className="contact-list">
          <li>
            <span className="contact-list__label">WhatsApp</span>
            <a
              href={buildWhatsAppLink('Hi, I have a question about JayKar Organics.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us
            </a>
          </li>
          <li>
            <span className="contact-list__label">Phone</span>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
          </li>
          <li>
            <span className="contact-list__label">Email</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
          <li>
            <span className="contact-list__label">Based in</span>
            <span>{siteConfig.city}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
