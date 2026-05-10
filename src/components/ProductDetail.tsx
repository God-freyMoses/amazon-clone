import React from 'react';
import { X, Star, Heart, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onViewDetail: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose, onViewDetail }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [quantity, setQuantity] = React.useState(1);
  const inWishlist = isInWishlist(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  // Get recommended products (same category, exclude current product)
  const recommended = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={18} className="fill-[#FFA41C] text-[#FFA41C]" />);
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <div key={i} className="relative">
            <Star size={18} className="text-gray-300 dark:text-gray-600" />
            <div className="absolute inset-0 overflow-hidden w-[50%]">
              <Star size={18} className="fill-[#FFA41C] text-[#FFA41C]" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={18} className="text-gray-300 dark:text-gray-600" />);
      }
    }
    return stars;
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto animate-[fadeIn_0.2s_ease-out]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-white dark:bg-gray-700 rounded-full shadow-md hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          aria-label="Close"
        >
          <X size={20} className="text-gray-600 dark:text-gray-300" />
        </button>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Image */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden aspect-square">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {product.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex">{renderStars(product.rating)}</div>
                <span className="text-sm text-[#007185] dark:text-[#4DB6D0]">
                  {product.reviewCount.toLocaleString()} ratings
                </span>
              </div>

              {/* Price */}
              <div className="border-t border-b border-gray-200 dark:border-gray-700 py-3 mb-3">
                {discount > 0 && (
                  <span className="text-sm text-[#CC0C39] font-medium">-{discount}% </span>
                )}
                <div className="flex items-baseline gap-1">
                  <span className="text-sm text-gray-500 dark:text-gray-400">R</span>
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {Math.floor(product.price)}
                  </span>
                  <span className="text-lg text-gray-900 dark:text-white">
                    {(product.price % 1).toFixed(2).substring(1)}
                  </span>
                </div>
                {product.originalPrice > product.price && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    List Price: <span className="line-through">R{product.originalPrice.toFixed(2)}</span>
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                {product.description}
              </p>

              {/* Features */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Truck size={16} className="text-green-600 dark:text-green-400 flex-shrink-0" />
                  <span><strong className="text-gray-900 dark:text-white">FREE delivery</strong> Tomorrow</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Shield size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>2-Year Protection Plan included</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <RotateCcw size={16} className="text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <span>Free 30-day returns</span>
                </div>
              </div>

              {/* Stock */}
              <p className="text-sm text-green-600 dark:text-green-400 font-medium mb-4">In Stock</p>

              {/* Quantity */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Qty:</span>
                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md overflow-hidden">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                    disabled={quantity <= 1}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-1.5 text-sm font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 min-w-[40px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => Math.min(10, q + 1))}
                    className="px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                    disabled={quantity >= 10}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    addToCart(product, quantity);
                    setQuantity(1);
                  }}
                  className="flex-1 bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#EEC200] text-gray-900 text-sm font-medium py-3 px-6 rounded-full border border-[#FCD200] shadow-sm transition-all hover:shadow-md flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-full border transition-all min-h-[44px] min-w-[44px] flex items-center justify-center ${
                    inWishlist
                      ? 'border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/30 text-red-500'
                      : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-400 hover:text-red-500 hover:border-red-300'
                  }`}
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart size={20} className={inWishlist ? 'fill-red-500' : ''} />
                </button>
              </div>
            </div>
          </div>

          {/* Recommended Products */}
          {recommended.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                🧠 You may also like
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {recommended.map(rec => (
                  <button
                    key={rec.id}
                    onClick={() => onViewDetail(rec)}
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 hover:shadow-md transition-all text-left group"
                  >
                    <div className="aspect-square rounded-md overflow-hidden mb-2">
                      <img
                        src={rec.image}
                        alt={rec.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <h4 className="text-xs font-medium text-gray-900 dark:text-gray-100 line-clamp-2 mb-1">
                      {rec.title}
                    </h4>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-xs text-gray-500 dark:text-gray-400">R</span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        {rec.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          size={10}
                          className={i < Math.floor(rec.rating) ? 'fill-[#FFA41C] text-[#FFA41C]' : 'text-gray-300 dark:text-gray-600'}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
