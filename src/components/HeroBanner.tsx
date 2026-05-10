import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../data/products';

interface HeroBannerProps {
  onCategorySelect: (cat: string) => void;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ onCategorySelect }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  const handleCtaClick = () => {
    // Map slide to category
    const categoryMap: Record<string, string> = {
      'Shop Electronics': 'Electronics',
      'Shop Fashion': 'Fashion',
      'Shop Home': 'Home & Kitchen',
      'Shop Books': 'Books',
    };
    const cat = categoryMap[slide.cta] || '';
    onCategorySelect(cat);
    // Scroll to products section
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Slide */}
      <div
        className={`relative w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[480px] bg-gradient-to-r ${slide.bgGradient} transition-all duration-700 ease-in-out`}
      >
        {/* Background image overlay */}
        <div className="absolute inset-0">
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 sm:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 drop-shadow-lg">
            {slide.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6 max-w-2xl drop-shadow">
            {slide.subtitle}
          </p>
          <button
            onClick={handleCtaClick}
            className="bg-[#FEBD69] hover:bg-[#F3A847] text-gray-900 font-bold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm sm:text-base transition-all duration-200 hover:scale-105 shadow-lg"
          >
            {slide.cta}
          </button>
        </div>

        {/* Gradient fade at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#E3E6E6] dark:from-gray-900 to-transparent" />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-700 p-1.5 sm:p-2 rounded-full shadow-lg transition-all z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="text-gray-800 dark:text-gray-200" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-700 p-1.5 sm:p-2 rounded-full shadow-lg transition-all z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="text-gray-800 dark:text-gray-200" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
