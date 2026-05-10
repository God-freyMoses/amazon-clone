import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import { Product, SortOption } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  searchQuery: string;
  selectedCategory: string;
  onCategorySelect: (cat: string) => void;
  onViewDetail: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  searchQuery,
  selectedCategory,
  onCategorySelect,
  onViewDetail,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Filter by price range
    if (priceMin) {
      result = result.filter(p => p.price >= parseFloat(priceMin));
    }
    if (priceMax) {
      result = result.filter(p => p.price <= parseFloat(priceMax));
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-az':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break; // 'featured' - keep original order
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, priceMin, priceMax]);

  const clearFilters = () => {
    setPriceMin('');
    setPriceMax('');
    onCategorySelect('');
  };

  const hasActiveFilters = selectedCategory || priceMin || priceMax;

  return (
    <section id="products-section" className="max-w-[1500px] mx-auto px-2 sm:px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            {selectedCategory || 'All Products'}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''}
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Filter toggle (mobile & desktop) */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm border rounded-md transition-colors ${
              showFilters || hasActiveFilters
                ? 'border-[#007185] dark:border-[#4DB6D0] text-[#007185] dark:text-[#4DB6D0] bg-[#007185]/5 dark:bg-[#4DB6D0]/5'
                : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-[#007185]'
            }`}
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 pr-8 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:border-[#007185] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
              <option value="name-az">Name: A to Z</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-4 shadow-sm animate-[slideDown_0.2s_ease-out]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Filters</h3>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-[#007185] dark:text-[#4DB6D0] hover:underline flex items-center gap-1"
              >
                <X size={12} /> Clear all
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            {/* Price Range */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Price:</span>
              <input
                type="number"
                placeholder="Min"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                className="w-20 px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#007185]"
              />
              <span className="text-gray-400">–</span>
              <input
                type="number"
                placeholder="Max"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-20 px-2 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#007185]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Active filter tags */}
      {hasActiveFilters && !showFilters && (
        <div className="flex flex-wrap gap-2 mb-3">
          {selectedCategory && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#007185]/10 dark:bg-[#4DB6D0]/10 text-[#007185] dark:text-[#4DB6D0] text-xs rounded-full">
              {selectedCategory}
              <button onClick={() => onCategorySelect('')} className="hover:text-red-500">
                <X size={12} />
              </button>
            </span>
          )}
          {(priceMin || priceMax) && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#007185]/10 dark:bg-[#4DB6D0]/10 text-[#007185] dark:text-[#4DB6D0] text-xs rounded-full">
              R{priceMin || '0'} – R{priceMax || '∞'}
              <button onClick={() => { setPriceMin(''); setPriceMax(''); }} className="hover:text-red-500">
                <X size={12} />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Product Grid / Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No results found</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4 max-w-md mx-auto">
            We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
          </p>
          <button
            onClick={clearFilters}
            className="bg-[#FFD814] hover:bg-[#F7CA00] text-gray-900 text-sm font-medium px-6 py-2.5 rounded-full border border-[#FCD200] transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductGrid;
