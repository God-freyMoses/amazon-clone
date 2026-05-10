import React from 'react';
import { categories } from '../data/products';

interface CategoryCardsProps {
  onCategorySelect: (cat: string) => void;
}

const CategoryCards: React.FC<CategoryCardsProps> = ({ onCategorySelect }) => {
  return (
    <section className="max-w-[1500px] mx-auto px-2 sm:px-4 -mt-8 sm:-mt-12 relative z-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {categories.map(cat => (
          <button
            key={cat.name}
            onClick={() => {
              onCategorySelect(cat.name);
              document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-200 dark:border-gray-700 hover:-translate-y-1"
          >
            {/* Image */}
            <div className={`relative h-24 sm:h-32 bg-gradient-to-br ${cat.color} overflow-hidden`}>
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <span className="absolute text-3xl sm:text-4xl top-2 left-2 drop-shadow-lg">
                {cat.icon}
              </span>
            </div>
            {/* Label */}
            <div className="p-2 sm:p-3">
              <h3 className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm truncate">
                {cat.name}
              </h3>
              <span className="text-[10px] sm:text-xs text-[#007185] dark:text-[#4DB6D0] group-hover:text-[#C7511F] dark:group-hover:text-[#E87B3F] transition-colors">
                Shop now →
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryCards;
