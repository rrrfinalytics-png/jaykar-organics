export interface ProductVariant {
  size: string;
  price: number;
  image: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  /** Soft background colour behind the bottle, e.g. "#f6e7c1" */
  accent: string;
  variants: ProductVariant[];
}
