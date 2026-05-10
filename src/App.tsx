import React, { useState, useCallback } from 'react';
import { Heart, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { StoreProvider } from './context/StoreContext';
import { ThemeProvider } from './context/ThemeContext';
import { useStore } from './context/StoreContext';
import { Product, Page } from './types';
import { products } from './data/products';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import CategoryCards from './components/CategoryCards';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import CartPanel from './components/CartPanel';
import Checkout from './components/Checkout';
import Toast from './components/Toast';
import Footer from './components/Footer';

const AppContent: React.FC = () => {
  const { wishlist, addToCart, toggleWishlist } = useStore();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleNavigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCategorySelect = useCallback((cat: string) => {
    setSelectedCategory(cat);
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
  }, [currentPage]);

  const handleViewDetail = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
  }, [currentPage]);

  // Wishlist items data
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-[#E3E6E6] dark:bg-gray-900 transition-colors duration-300">
      {/* Navbar */}
      <Navbar
        onCartOpen={() => setCartOpen(true)}
        onNavigate={handleNavigate}
        currentPage={currentPage}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />

      {/* Main Content */}
      <main className="min-h-[60vh]">
        {currentPage === 'home' && (
          <>
            {/* Hero Banner Carousel */}
            <HeroBanner onCategorySelect={handleCategorySelect} />

            {/* Category Cards */}
            <div className="py-4 sm:py-6">
              <CategoryCards onCategorySelect={handleCategorySelect} />
            </div>

            {/* Product Grid with Filtering & Sorting */}
            <ProductGrid
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onCategorySelect={handleCategorySelect}
              onViewDetail={handleViewDetail}
            />
          </>
        )}

        {currentPage === 'checkout' && (
          <Checkout onNavigate={handleNavigate} />
        )}

        {currentPage === 'wishlist' && (
          <div className="max-w-[1500px] mx-auto px-2 sm:px-4 py-6">
            <button
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-1 text-sm text-[#007185] dark:text-[#4DB6D0] hover:underline mb-4"
            >
              <ArrowLeft size={16} /> Back to shopping
            </button>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Heart size={24} className="text-red-500 fill-red-500" />
              Your Wishlist
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              {wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''} saved
            </p>

            {wishlistProducts.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="text-6xl mb-4">💝</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Your wishlist is empty
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Save items you love by tapping the heart icon on any product.
                </p>
                <button
                  onClick={() => handleNavigate('home')}
                  className="bg-[#FFD814] hover:bg-[#F7CA00] text-gray-900 text-sm font-medium px-6 py-2.5 rounded-full border border-[#FCD200] transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-end mb-4">
                  <button
                    onClick={() => {
                      wishlist.forEach(id => toggleWishlist(id));
                    }}
                    className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors"
                  >
                    <Trash2 size={12} /> Clear wishlist
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {wishlistProducts.map(product => (
                    <div
                      key={product.id}
                      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 overflow-hidden flex flex-col group"
                    >
                      <div className="relative aspect-square bg-gray-50 dark:bg-gray-700 overflow-hidden cursor-pointer">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          onClick={() => handleViewDetail(product)}
                        />
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-red-50 dark:bg-red-900/30 text-red-500 shadow-md"
                          aria-label="Remove from wishlist"
                        >
                          <Heart size={16} className="fill-red-500" />
                        </button>
                      </div>
                      <div className="p-3 sm:p-4 flex flex-col flex-1">
                        <h3
                          className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-2 mb-1 cursor-pointer hover:text-[#C7511F] dark:hover:text-[#E87B3F] transition-colors"
                          onClick={() => handleViewDetail(product)}
                        >
                          {product.title}
                        </h3>
                        <div className="flex items-baseline gap-0.5 mt-auto pt-2">
                          <span className="text-xs text-gray-500 dark:text-gray-400">R</span>
                          <span className="text-lg font-bold text-gray-900 dark:text-white">
                            {product.price.toFixed(2)}
                          </span>
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="w-full mt-2 bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#EEC200] text-gray-900 text-xs sm:text-sm font-medium py-2 px-4 rounded-full border border-[#FCD200] shadow-sm transition-all hover:shadow-md flex items-center justify-center gap-1.5 min-h-[36px]"
                        >
                          <ShoppingBag size={14} />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Overlays */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onViewDetail={handleViewDetail}
        />
      )}

      <CartPanel
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => handleNavigate('checkout')}
      />

      <Toast />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </ThemeProvider>
  );
};

export default App;
