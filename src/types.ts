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
  variants: ProductVariant[];
}
