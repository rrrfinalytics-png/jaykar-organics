import { siteConfig } from '../config';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <h1 className="hero__title">Clean living, made with bioenzymes.</h1>
        <p className="hero__lead">{siteConfig.tagline}</p>
        <a className="button button--primary" href="#products">
          View products
        </a>
      </div>
    </section>
  );
}
