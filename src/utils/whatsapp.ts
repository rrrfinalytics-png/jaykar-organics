import { siteConfig } from '../config';
import { formatPrice } from './format';

export function buildProductOrderLink(productName: string, size: string, price: number): string {
  const message = `Hi, I'd like to order ${productName} (${size}), priced at ${formatPrice(price)}.`;
  return buildWhatsAppLink(message);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
