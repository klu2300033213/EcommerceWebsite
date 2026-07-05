import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { FiSearch, FiSliders } from 'react-icons/fi';

const CATEGORIES = ['all', 'laptops', 'mobiles', 'computers', 'pendrives'];
const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A-Z' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [sort, setSort] = useState('default');
  const [localSearch, setLocalSearch] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    const s = searchParams.get('search') || '';
    setActiveCategory(cat);
    setSearch(s);
    setLocalSearch(s);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (activeCategory !== 'all') params.category = activeCategory;
    if (search) params.search = search;

    getAllProducts(params)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [activeCategory, search]);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setSearch('');
    setLocalSearch('');
    const p = {};
    if (cat !== 'all') p.category = cat;
    setSearchParams(p);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(localSearch);
    setActiveCategory('all');
    const p = {};
    if (localSearch) p.search = localSearch;
    setSearchParams(p);
  };

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sort === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="section container">
      {/* Header */}
      <div className="mb-32">
        <h1 className="section-title gradient-text">
          {search ? `Results for "${search}"` : activeCategory !== 'all' ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1) : 'All Products'}
        </h1>
        <p className="section-subtitle">{products.length} products found</p>
      </div>

      {/* Search + Sort bar */}
      <div className="flex gap-12 mb-32" style={{ flexWrap: 'wrap' }}>
        <form className="flex gap-8" style={{ flex: 1, minWidth: 200 }} onSubmit={handleSearchSubmit}>
          <input
            className="form-input"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <FiSearch size={16} />
          </button>
        </form>
        <div className="flex items-center gap-8">
          <FiSliders size={16} style={{ color: 'var(--text-muted)' }} />
          <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="products-page">
        {/* Sidebar Filters */}
        <aside className="products-sidebar">
          <div className="filter-panel">
            <div>
              <div className="filter-title">Category</div>
              {CATEGORIES.map((cat) => (
                <div
                  key={cat}
                  className={`filter-option ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(cat)}
                >
                  <span>
                    {cat === 'all' ? '🛍️' : cat === 'laptops' ? '💻' : cat === 'mobiles' ? '📱' : cat === 'computers' ? '🖥️' : '💾'}
                  </span>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-main">
          {loading ? (
            <div className="loading-spinner">
              <div className="spinner" />
              <span>Loading...</span>
            </div>
          ) : sorted.length > 0 ? (
            <div className="products-grid">
              {sorted.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon">🔍</div>
              <div className="empty-state__title">No products found</div>
              <div className="empty-state__desc">
                {search ? `No results for "${search}". Try a different keyword.` : 'No products in this category yet.'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
