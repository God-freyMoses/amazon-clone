import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
  Heart,
  User,
} from 'lucide-react';
import amazonLogo from '@/amazon logo.png';
import { useStore } from '../context/StoreContext';
import { useTheme } from '../context/ThemeContext';
import { categories } from '../data/products';
import { Page } from '../types';

interface NavbarProps {
  onCartOpen: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategorySelect: (cat: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({
  onCartOpen,
  onNavigate,
  currentPage: _currentPage,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
}) => {
  const { getCartCount, wishlist } = useStore();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdown, setAccountDropdown] = useState(false);
  const [searchCategory, setSearchCategory] = useState('All');
  const cartCount = getCartCount();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAccountDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchQuery);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top Nav Bar */}
      <nav className="bg-[#131921] dark:bg-gray-900 text-white">
        <div className="max-w-[1500px] mx-auto px-2 sm:px-4">
          <div className="flex items-center h-[60px] gap-1 sm:gap-2">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 hover:bg-[#37475a] rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <button
              onClick={() => { onNavigate('home'); onSearchChange(''); }}
              className="flex-shrink-0 p-1 sm:p-2 hover:outline hover:outline-1 hover:outline-white rounded-md transition-colors"
              aria-label="Amazon Home"
            >
              <div className="flex items-center">
                <img
                  src={amazonLogo}
                  alt="Amazon"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>
            </button>

            {/* Deliver to - hidden on mobile */}
            <button className="hidden md:flex items-center gap-1 px-2 py-1 hover:outline hover:outline-1 hover:outline-white rounded-md transition-colors text-xs lg:text-sm flex-shrink-0">
              <MapPin size={16} className="text-white flex-shrink-0" />
              <div className="text-left">
                <span className="text-[#CCCCCC] block text-xs">Deliver to</span>
                <span className="font-bold text-white text-sm">Johannesburg, South Africa</span>
              </div>
            </button>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="flex-1 flex max-w-3xl mx-1 sm:mx-2"
            >
              {/* Category dropdown - hidden on small screens */}
              <select
                value={searchCategory}
                onChange={(e) => {
                  setSearchCategory(e.target.value);
                  onCategorySelect(e.target.value === 'All' ? '' : e.target.value);
                }}
                className="hidden sm:block bg-[#E6E6E6] dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs lg:text-sm rounded-l-md px-1 lg:px-2 py-2 border-0 focus:ring-2 focus:ring-[#FEBD69] outline-none cursor-pointer"
              >
                <option>All</option>
                {categories.map(cat => (
                  <option key={cat.name}>{cat.name}</option>
                ))}
              </select>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Amazon"
                className="flex-1 px-3 py-2 text-sm lg:text-base text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 outline-none min-w-0"
              />
              <button
                type="submit"
                className="bg-[#FEBD69] hover:bg-[#F3A847] px-3 sm:px-4 rounded-r-md transition-colors flex-shrink-0"
                aria-label="Search"
              >
                <Search size={20} className="text-gray-800" />
              </button>
            </form>

            {/* Dark Mode Toggle - hidden on mobile */}
            <button
              onClick={toggleTheme}
              className="hidden sm:flex p-2 hover:bg-[#37475a] rounded-md transition-colors flex-shrink-0"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Account */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setAccountDropdown(!accountDropdown)}
                className="hidden sm:flex items-center gap-1 px-2 py-1 hover:outline hover:outline-1 hover:outline-white rounded-md transition-colors flex-shrink-0"
              >
                <div className="text-left">
                  <span className="text-[#CCCCCC] block text-xs">Hello, Sign in</span>
                  <span className="font-bold text-white text-xs lg:text-sm flex items-center">
                    Account & Lists <ChevronDown size={12} className="ml-1" />
                  </span>
                </div>
              </button>
              {accountDropdown && (
                <div className="absolute right-0 top-full mt-1 w-56 bg-white dark:bg-gray-800 rounded-md shadow-xl border dark:border-gray-700 z-50 py-2">
                  <div className="px-4 py-2 text-sm font-bold text-gray-900 dark:text-white">
                    Hello, User!
                  </div>
                  <hr className="dark:border-gray-700" />
                  <button
                    onClick={() => { onNavigate('home'); setAccountDropdown(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Your Account
                  </button>
                  <button
                    onClick={() => { onNavigate('wishlist'); setAccountDropdown(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                  >
                    <Heart size={14} /> Wishlist ({wishlist.length})
                  </button>
                  <button
                    onClick={() => { onNavigate('home'); setAccountDropdown(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Your Orders
                  </button>
                </div>
              )}
            </div>

            {/* Returns & Orders - hidden on small */}
            <button
              className="hidden lg:flex items-center px-2 py-1 hover:outline hover:outline-1 hover:outline-white rounded-md transition-colors flex-shrink-0"
              onClick={() => onNavigate('home')}
            >
              <div className="text-left">
                <span className="text-[#CCCCCC] block text-xs">Returns</span>
                <span className="font-bold text-white text-sm">& Orders</span>
              </div>
            </button>

            {/* Cart */}
            <button
              onClick={onCartOpen}
              className="flex items-center px-2 py-1 hover:outline hover:outline-1 hover:outline-white rounded-md transition-colors flex-shrink-0 relative"
              aria-label={`Cart with ${cartCount} items`}
            >
              <div className="relative">
                <ShoppingCart size={28} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-1 bg-[#F08804] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:block font-bold text-sm ml-1 mt-2">Cart</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Sub Navigation Bar */}
      <div className="bg-[#232f3e] dark:bg-gray-800 text-white text-sm">
        <div className="max-w-[1500px] mx-auto px-2 sm:px-4 flex items-center gap-1 overflow-x-auto scrollbar-hide">
          <button className="lg:hidden px-3 py-2 hover:bg-[#37475a] rounded transition-colors whitespace-nowrap flex items-center gap-1">
            <User size={14} /> Account
          </button>
          <button className="lg:hidden px-3 py-2 hover:bg-[#37475a] rounded transition-colors whitespace-nowrap flex items-center gap-1"
            onClick={() => onNavigate('wishlist')}
          >
            <Heart size={14} /> Wishlist ({wishlist.length})
          </button>
          <button
            onClick={() => { onNavigate('home'); onCategorySelect(''); }}
            className={`px-3 py-2 hover:bg-[#37475a] rounded transition-colors whitespace-nowrap ${!selectedCategory ? 'bg-[#37475a]' : ''}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => onCategorySelect(cat.name)}
              className={`px-3 py-2 hover:bg-[#37475a] rounded transition-colors whitespace-nowrap ${selectedCategory === cat.name ? 'bg-[#37475a]' : ''}`}
            >
              {cat.name}
            </button>
          ))}
          <button
            onClick={toggleTheme}
            className="sm:hidden px-3 py-2 hover:bg-[#37475a] rounded transition-colors whitespace-nowrap flex items-center gap-1 ml-auto"
          >
            {theme === 'light' ? <><Moon size={14} /> Dark</> : <><Sun size={14} /> Light</>}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute top-0 left-0 w-[300px] h-full bg-white dark:bg-gray-900 shadow-2xl overflow-y-auto">
            <div className="bg-[#232f3e] p-4 flex items-center justify-between">
              <span className="text-white font-bold text-lg">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white">
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">Shop by Department</h3>
              {categories.map(cat => (
                <button
                  key={cat.name}
                  onClick={() => {
                    onCategorySelect(cat.name);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md flex items-center gap-3 text-sm"
                >
                  <span className="text-xl">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
              <hr className="my-4 dark:border-gray-700" />
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">Your Account</h3>
              <button
                onClick={() => { onNavigate('wishlist'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md flex items-center gap-3 text-sm"
              >
                <Heart size={18} /> Wishlist ({wishlist.length})
              </button>
              <button
                onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md flex items-center gap-3 text-sm"
              >
                <User size={18} /> Your Account
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
