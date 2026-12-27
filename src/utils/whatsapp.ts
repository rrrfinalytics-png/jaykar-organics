import { siteConfig } from '../config';
import { formatPrice } from './format';

export interface CustomerDetails {
  customerName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderDetails extends CustomerDetails {
  productName: string;
  size: string;
  unitPrice: number;
  quantity: number;
}

export function buildOrderMessage(details: OrderDetails): string {
  const total = details.unitPrice * details.quantity;

  const addressLines = [details.addressLine1, details.addressLine2]
    .filter((line) => line.trim() !== '');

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
    `Address: ${addressLines[0]}`,
    ...addressLines.slice(1),
    `City: ${details.city}`,
    `State: ${details.state}`,
    `Pincode: ${details.pincode}`,
    '',
    'Thank you.'
  ].join('\n');
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}