import { siteConfig } from '../config';
import { Logo } from './Logo';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">Clean living, made with bioenzymes.</h1>
          <p className="hero__lead">{siteConfig.tagline}</p>
          <div className="hero__actions">
            <a className="button button--light" href="#products">
              View products
            </a>
            <a className="button button--outline-light" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <Logo variant="large" />
        </div>
      </div>
    </section>
  );
}
