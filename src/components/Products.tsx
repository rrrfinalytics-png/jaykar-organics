import { useMemo, useState } from 'react';
import { products } from '../data/products';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ProductFilters, type SortOption } from './ProductFilters';

const ALL_CATEGORIES = 'All';

const lowestPrice = (product: Product): number =>
  Math.min(...product.variants.map((variant) => variant.price));

export function Products() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('default');

  const categories = useMemo(
    () => [ALL_CATEGORIES, ...Array.from(new Set(products.map((p) => p.category)))],
    [],
  );

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory = category === ALL_CATEGORIES || product.category === category;
      const matchesSearch =
        term === '' ||
        [product.name, product.description, product.category].some((text) =>
          text.toLowerCase().includes(term),
        );
      const matchesStock = !inStockOnly || product.variants.some((variant) => variant.inStock);
      return matchesCategory && matchesSearch && matchesStock;
    });

    switch (sort) {
      case 'name':
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      case 'price-asc':
        return [...filtered].sort((a, b) => lowestPrice(a) - lowestPrice(b));
      case 'price-desc':
        return [...filtered].sort((a, b) => lowestPrice(b) - lowestPrice(a));
      default:
        return filtered;
    }
  }, [query, category, inStockOnly, sort]);

  const hasActiveFilters =
    query !== '' || category !== ALL_CATEGORIES || inStockOnly || sort !== 'default';

  const clearFilters = () => {
    setQuery('');
    setCategory(ALL_CATEGORIES);
    setInStockOnly(false);
    setSort('default');
  };

  const count = visibleProducts.length;

  return (
    <section className="section" id="products">
      <div className="container">
        <h2 className="section__title">Products</h2>
        <p className="section__intro">Choose a size to see its price. Order directly on WhatsApp.</p>

        <ProductFilters
          query={query}
          onQueryChange={setQuery}
          categories={categories}
          activeCategory={category}
          onCategoryChange={setCategory}
          inStockOnly={inStockOnly}
          onInStockChange={setInStockOnly}
          sort={sort}
          onSortChange={setSort}
        />

        <div className="results-bar">
          <p className="results-count" aria-live="polite">
            {count} {count === 1 ? 'product' : 'products'}
          </p>
          {hasActiveFilters && (
            <button type="button" className="text-button" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>

        {count > 0 ? (
          <div className="product-list">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No products match your search. Try a different word or clear the filters.</p>
            <button type="button" className="button" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}