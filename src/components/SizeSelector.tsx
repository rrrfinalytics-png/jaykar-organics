import type { ProductVariant } from '../types';

interface SizeSelectorProps {
  variants: ProductVariant[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function SizeSelector({ variants, selectedIndex, onSelect }: SizeSelectorProps) {
  return (
    <div className="sizes" role="radiogroup" aria-label="Choose a size">
      {variants.map((variant, index) => {
        const isActive = index === selectedIndex;
        const classes = ['size'];
        if (isActive) classes.push('size--active');
        if (!variant.inStock) classes.push('size--sold-out');

        return (
          <button
            key={variant.size}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={classes.join(' ')}
            onClick={() => onSelect(index)}
          >
            {variant.size}
          </button>
        );
      })}
    </div>
  );
}
