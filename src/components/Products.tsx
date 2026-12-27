import { products } from '../data/products';
import { ProductCard } from './ProductCard';

export function Products() {
  return (
    <section className="section" id="products">
      <div className="container">
        <h2 className="section__title">Products</h2>
        <p className="section__intro">Choose a size to see its price. Order directly on WhatsApp.</p>
        <div className="product-list">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
