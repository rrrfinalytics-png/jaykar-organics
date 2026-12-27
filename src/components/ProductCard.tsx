import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Product } from '../types';
import { formatPrice } from '../utils/format';
import { buildProductOrderLink } from '../utils/whatsapp';
import { SizeSelector } from './SizeSelector';
import { assetUrl } from '../utils/assets';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const variant = product.variants[selectedIndex];

  return (
    <article className="product" style={{ '--accent': product.accent } as CSSProperties}>
      <div className="product__image">
        {/* key forces the image to re-mount so the fade-in plays on every size change */}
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

        <p className="product__price">{formatPrice(variant.price)}</p>

        {variant.inStock ? (
          <a
            className="button button--primary"
            href={buildProductOrderLink(product.name, variant.size, variant.price)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Order on WhatsApp
          </a>
        ) : (
          <button type="button" className="button" disabled>
            Sold Out
          </button>
        )}
      </div>
    </article>
  );
}
