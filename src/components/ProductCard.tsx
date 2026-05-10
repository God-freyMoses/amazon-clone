import React from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onViewDetail: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetail }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} size={14} className="fill-[#FFA41C] text-[#FFA41C]" />
        );
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <div key={i} className="relative">
            <Star size={14} className="text-gray-300 dark:text-gray-600" />
            <div className="absolute inset-0 overflow-hidden w-[50%]">
              <Star size={14} className="fill-[#FFA41C] text-[#FFA41C]" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} size={14} className="text-gray-300 dark:text-gray-600" />
        );
      }
    }
    return stars;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 overflow-hidden flex flex-col group">
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-50 dark:bg-gray-700 overflow-hidden cursor-pointer">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onClick={() => onViewDetail(product)}
        />
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-2 left-2 bg-[#CC0C39] text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded">
            {product.badge}
          </span>
        )}
        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute top-2 right-10 bg-[#232f3e] dark:bg-gray-600 text-white text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded">
            -{discount}%
          </span>
        )}
        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          className={`absolute top-2 right-2 p-1.5 rounded-full shadow-md transition-all duration-200 ${
            inWishlist
              ? 'bg-red-50 dark:bg-red-900/30 text-red-500'
              : 'bg-white/80 dark:bg-gray-800/80 text-gray-400 hover:text-red-500'
          }`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} className={inWishlist ? 'fill-red-500' : ''} />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        {/* Title */}
        <h3
          className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-2 mb-1 cursor-pointer hover:text-[#C7511F] dark:hover:text-[#E87B3F] transition-colors"
          onClick={() => onViewDetail(product)}
        >
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-1.5">
          <div className="flex">{renderStars(product.rating)}</div>
          <span className="text-xs text-[#007185] dark:text-[#4DB6D0]">
            {product.reviewCount.toLocaleString()}
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-1 flex-wrap">
            <span className="text-xs text-gray-500 dark:text-gray-400 align-top">R</span>
            <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              {Math.floor(product.price)}
            </span>
            <span className="text-xs sm:text-sm text-gray-900 dark:text-white">
              {(product.price % 1).toFixed(2).substring(1)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-500 dark:text-gray-400 line-through ml-1">
                R{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Delivery info */}
          <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 mt-1">
            FREE delivery <strong className="text-gray-900 dark:text-white">Tomorrow</strong>
          </p>

          {/* Add to Cart button */}
          <button
            onClick={() => addToCart(product)}
            className="w-full mt-2 bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#EEC200] text-gray-900 text-xs sm:text-sm font-medium py-2 px-4 rounded-full border border-[#FCD200] shadow-sm transition-all duration-150 hover:shadow-md flex items-center justify-center gap-1.5 min-h-[36px] sm:min-h-[40px]"
          >
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
