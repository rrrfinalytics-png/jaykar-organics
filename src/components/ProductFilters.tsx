export type SortOption = 'default' | 'name' | 'price-asc' | 'price-desc';

interface ProductFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  categories: string[];
  activeCategory: string;
  onCategoryChange: (value: string) => void;
  inStockOnly: boolean;
  onInStockChange: (value: boolean) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
}

export function ProductFilters({
  query,
  onQueryChange,
  categories,
  activeCategory,
  onCategoryChange,
  inStockOnly,
  onInStockChange,
  sort,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <div className="filters">
      <div className="filters__search">
        <label htmlFor="product-search" className="visually-hidden">
          Search products
        </label>
        <input
          id="product-search"
          type="search"
          placeholder="Search by name or use"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>

      <div className="chips" role="group" aria-label="Filter by category">
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              className={isActive ? 'chip chip--active' : 'chip'}
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="filters__controls">
        <label className="filters__toggle">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => onInStockChange(event.target.checked)}
          />
          In stock only
        </label>

        <label className="filters__sort">
          Sort by
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
          >
            <option value="default">Featured</option>
            <option value="name">Name, A to Z</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>
        </label>
      </div>
    </div>
  );
}