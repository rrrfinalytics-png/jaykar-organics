import { siteConfig } from '../config';
import { formatPrice } from './format';

export interface OrderDetails {
  productName: string;
  size: string;
  unitPrice: number;
  quantity: number;
  customerName: string;
  address: string;
}

export function buildOrderMessage(details: OrderDetails): string {
  const total = details.unitPrice * details.quantity;

  return [
    'Hi, I would like to place an order with JayKar Organics.',
    '',
    `Product: ${details.productName}`,
    `Size: ${details.size}`,
    `Quantity: ${details.quantity}`,
    `Price per bottle: ${formatPrice(details.unitPrice)}`,
    `Total: ${formatPrice(total)}`,
    '',
    `Name: ${details.customerName}`,
    `Delivery address: ${details.address}`,
  ].join('\n');
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}