import { buildWhatsAppLink } from '../utils/whatsapp';

export function OrderBand() {
  return (
    <section className="order-band">
      <div className="container order-band__inner">
        <h2 className="order-band__title">Ready to order?</h2>
        <p>Pick your size, then send us a message on WhatsApp. We'll confirm your order and delivery.</p>
        <a
          className="button button--dark"
          href={buildWhatsAppLink('Hi, I would like to place an order with JayKar Organics.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
