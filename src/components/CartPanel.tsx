import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CartPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartPanel: React.FC<CartPanelProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useStore();
  const total = getCartTotal();
  const count = getCartCount();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[70] backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white dark:bg-gray-800 shadow-2xl z-[80] transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-[#232f3e] dark:bg-gray-900 text-white">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ShoppingBag size={20} />
            Shopping Cart ({count})
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Your cart is empty
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Looks like you haven't added anything yet.
              </p>
              <button
                onClick={onClose}
                className="bg-[#FFD814] hover:bg-[#F7CA00] text-gray-900 text-sm font-medium px-6 py-2.5 rounded-full border border-[#FCD200] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {cart.map(item => (
                <div
                  key={item.product.id}
                  className="flex gap-3 bg-gray-50 dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-20 h-20 object-cover rounded-md flex-shrink-0"
                    loading="lazy"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 mb-1">
                      {item.product.title}
                    </h4>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      R{item.product.price.toFixed(2)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-gray-300 dark:border-gray-500 rounded-md overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-300"
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 py-1 text-xs font-medium text-gray-900 dark:text-white bg-white dark:bg-gray-600 min-w-[32px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-700 dark:text-gray-300"
                          disabled={item.quantity >= 10}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                        aria-label="Remove from cart"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {/* Line Total */}
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Subtotal: <strong className="text-gray-900 dark:text-white">R{(item.product.price * item.quantity).toFixed(2)}</strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800">
            {/* Subtotal */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Items ({count}):
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                R{total.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Shipping:</span>
              <span className="text-sm text-green-600 dark:text-green-400 font-medium">FREE</span>
            </div>
            <hr className="my-2 dark:border-gray-700" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-bold text-gray-900 dark:text-white">Subtotal:</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                R{total.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 text-center">
              Shipping and tax calculated at checkout
            </p>
            <button
              onClick={() => { onClose(); onCheckout(); }}
              className="w-full bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#EEC200] text-gray-900 text-sm font-medium py-3 px-6 rounded-full border border-[#FCD200] shadow-sm transition-all hover:shadow-md min-h-[44px]"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full mt-2 text-sm text-[#007185] dark:text-[#4DB6D0] hover:underline py-2"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPanel;
