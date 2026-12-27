import { useCallback, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Product } from '../types';
import { assetUrl } from '../utils/assets';
import { formatPrice } from '../utils/format';
import {
  buildOrderMessage,
  buildWhatsAppLink,
  type CustomerDetails,
  type OrderDetails,
} from '../utils/whatsapp';
import { OrderDialog } from './OrderDialog';
import { SizeSelector } from './SizeSelector';

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 20;

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const [isOrdering, setIsOrdering] = useState(false);

  const variant = product.variants[selectedIndex];
  const total = variant.price * quantity;

  const closeDialog = useCallback(() => setIsOrdering(false), []);

  const sendOrder = useCallback(
    (customer: CustomerDetails) => {
      const details: OrderDetails = {
        productName: product.name,
        size: variant.size,
        unitPrice: variant.price,
        quantity,
        ...customer,
      };
      window.open(buildWhatsAppLink(buildOrderMessage(details)), '_blank', 'noopener,noreferrer');
      setIsOrdering(false);
    },
    [product.name, variant.size, variant.price, quantity],
  );

  return (
    <article className="product" style={{ '--accent': product.accent } as CSSProperties}>
      <div className="product__image">
        <img
          key={variant.image}
          src={assetUrl(variant.image)}
          alt={`${product.name}, ${variant.size} bottle`}
          loading="lazy"
          className="product__bottle"
        />
        {!variant.inStock && <span className="sold-out-badge">Sold Out</span>}
      </div>

      <div className="product__body">
        <p className="product__category">{product.category}</p>
        <h3 className="product__name">{product.name}</h3>
        <p className="product__description">{product.description}</p>

        <SizeSelector
          variants={product.variants}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
        />

        {variant.inStock && (
          <div className="quantity">
            <span className="quantity__label" id={`qty-${product.id}`}>Quantity</span>
            <div className="stepper" role="group" aria-labelledby={`qty-${product.id}`}>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(MIN_QUANTITY, q - 1))}
                disabled={quantity <= MIN_QUANTITY}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <output aria-live="polite">{quantity}</output>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                disabled={quantity >= MAX_QUANTITY}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>
        )}

        <div className="product__pricing">
          <p className="product__price">{formatPrice(total)}</p>
          <p className="product__unit">
            {quantity > 1
              ? `${quantity} × ${formatPrice(variant.price)}`
              : `${formatPrice(variant.price)} per bottle`}
          </p>
        </div>

        {variant.inStock ? (
          <button
            type="button"
            className="button button--primary"
            onClick={() => setIsOrdering(true)}
          >
            Order on WhatsApp
          </button>
        ) : (
          <button type="button" className="button" disabled>
            Sold Out
          </button>
        )}
      </div>

      {isOrdering && (
        <OrderDialog
          productName={product.name}
          size={variant.size}
          quantity={quantity}
          total={total}
          onConfirm={sendOrder}
          onClose={closeDialog}
        />
      )}
    </article>
  );
}