import React, { useState } from 'react';
import { ArrowLeft, Check, Truck, Zap, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Page } from '../types';

interface CheckoutProps {
  onNavigate: (page: Page) => void;
}

interface ShippingInfo {
  fullName: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
}

interface FormErrors {
  [key: string]: string;
}

type DeliveryOption = 'standard' | 'express' | 'free';

const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const { cart, getCartTotal, clearCart } = useStore();
  const [step, setStep] = useState(1);
  const [orderId, setOrderId] = useState('');
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '', address1: '', address2: '', city: '', state: '', zip: '', phone: '', email: '',
  });
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>('standard');
  const [errors, setErrors] = useState<FormErrors>({});

  const subtotal = getCartTotal();
  const shippingCost = deliveryOption === 'express' ? 12.99 : deliveryOption === 'standard' ? 4.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const validateStep1 = (): boolean => {
    const newErrors: FormErrors = {};
    if (!shippingInfo.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!shippingInfo.address1.trim()) newErrors.address1 = 'Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
    if (!shippingInfo.zip.trim()) newErrors.zip = 'ZIP code is required';
    else if (!/^\d{5}(-\d{4})?$/.test(shippingInfo.zip)) newErrors.zip = 'Invalid ZIP code format';
    if (!shippingInfo.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[\d\s\-()+]{10,}$/.test(shippingInfo.phone)) newErrors.phone = 'Invalid phone number';
    if (!shippingInfo.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email)) newErrors.email = 'Invalid email format';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 3) {
      // Place order
      const id = 'AMZ-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
      setOrderId(id);
      clearCart();
    }
    setStep(prev => Math.min(prev + 1, 4));
    window.scrollTo(0, 0);
  };

  const updateField = (field: keyof ShippingInfo, value: string) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const inputClass = (field: string) =>
    `w-full px-3 py-2.5 text-sm border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#007185] transition-colors ${
      errors[field] ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
    }`;

  // Step 4: Confirmation
  if (step === 4) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={40} className="text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Order Placed Successfully! 🎉
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Thank you for your purchase. Your order has been confirmed.
          </p>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6 text-left">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500 dark:text-gray-400">Order ID:</span>
              <span className="font-mono font-bold text-gray-900 dark:text-white">{orderId}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500 dark:text-gray-400">Order Total:</span>
              <span className="font-bold text-gray-900 dark:text-white">R{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Est. Delivery:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {deliveryOption === 'express'
                  ? '1-2 business days'
                  : deliveryOption === 'standard'
                  ? '3-5 business days'
                  : '5-7 business days'}
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            A confirmation email has been sent to <strong>{shippingInfo.email}</strong>
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-[#FFD814] hover:bg-[#F7CA00] text-gray-900 text-sm font-medium px-8 py-3 rounded-full border border-[#FCD200] shadow-sm transition-all hover:shadow-md"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-2 sm:px-4 py-6">
      {/* Back button */}
      <button
        onClick={() => step > 1 ? setStep(step - 1) : onNavigate('home')}
        className="flex items-center gap-1 text-sm text-[#007185] dark:text-[#4DB6D0] hover:underline mb-4"
      >
        <ArrowLeft size={16} />
        {step > 1 ? 'Back to previous step' : 'Back to shopping'}
      </button>

      {/* Step indicator */}
      <div className="flex items-center justify-center mb-6">
        {['Shipping', 'Delivery', 'Review'].map((label, i) => (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step > i + 1
                    ? 'bg-green-500 text-white'
                    : step === i + 1
                    ? 'bg-[#007185] dark:bg-[#4DB6D0] text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {step > i + 1 ? <Check size={16} /> : i + 1}
              </div>
              <span className="text-[10px] sm:text-xs mt-1 text-gray-500 dark:text-gray-400 font-medium">
                {label}
              </span>
            </div>
            {i < 2 && (
              <div
                className={`w-12 sm:w-20 h-0.5 mb-5 mx-1 ${
                  step > i + 1 ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  📦 Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className={inputClass('fullName')}
                      placeholder="John Doe"
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Address Line 1 *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.address1}
                      onChange={(e) => updateField('address1', e.target.value)}
                      className={inputClass('address1')}
                      placeholder="123 Main Street"
                    />
                    {errors.address1 && <p className="text-xs text-red-500 mt-1">{errors.address1}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Address Line 2
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.address2}
                      onChange={(e) => updateField('address2', e.target.value)}
                      className={inputClass('address2')}
                      placeholder="Apt, Suite, Unit (optional)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      className={inputClass('city')}
                      placeholder="New York"
                    />
                    {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.state}
                      onChange={(e) => updateField('state', e.target.value)}
                      className={inputClass('state')}
                      placeholder="NY"
                    />
                    {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.zip}
                      onChange={(e) => updateField('zip', e.target.value)}
                      className={inputClass('zip')}
                      placeholder="10001"
                    />
                    {errors.zip && <p className="text-xs text-red-500 mt-1">{errors.zip}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={shippingInfo.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={inputClass('phone')}
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={shippingInfo.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputClass('email')}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>
              </>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  🚚 Choose Delivery Speed
                </h2>
                <div className="space-y-3">
                  <label
                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-all ${
                      deliveryOption === 'express'
                        ? 'border-[#007185] dark:border-[#4DB6D0] bg-[#007185]/5 dark:bg-[#4DB6D0]/5'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === 'express'}
                      onChange={() => setDeliveryOption('express')}
                      className="accent-[#007185]"
                    />
                    <Zap size={24} className="text-orange-500 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white text-sm">Express Shipping</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">1-2 business days</div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">R12.99</span>
                  </label>

                  <label
                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-all ${
                      deliveryOption === 'standard'
                        ? 'border-[#007185] dark:border-[#4DB6D0] bg-[#007185]/5 dark:bg-[#4DB6D0]/5'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === 'standard'}
                      onChange={() => setDeliveryOption('standard')}
                      className="accent-[#007185]"
                    />
                    <Truck size={24} className="text-blue-500 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white text-sm">Standard Shipping</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">3-5 business days</div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">R4.99</span>
                  </label>

                  <label
                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-all ${
                      deliveryOption === 'free'
                        ? 'border-[#007185] dark:border-[#4DB6D0] bg-[#007185]/5 dark:bg-[#4DB6D0]/5'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryOption === 'free'}
                      onChange={() => setDeliveryOption('free')}
                      className="accent-[#007185]"
                    />
                    <Package size={24} className="text-green-500 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white text-sm">Free Shipping</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">5-7 business days</div>
                    </div>
                    <span className="font-bold text-green-600 dark:text-green-400">FREE</span>
                  </label>
                </div>
              </>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  🧾 Review Your Order
                </h2>

                {/* Shipping summary */}
                <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">Shipping Address</h4>
                    <button onClick={() => setStep(1)} className="text-xs text-[#007185] dark:text-[#4DB6D0] hover:underline">
                      Change
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {shippingInfo.fullName}<br />
                    {shippingInfo.address1}
                    {shippingInfo.address2 && `, ${shippingInfo.address2}`}<br />
                    {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zip}<br />
                    {shippingInfo.phone}
                  </p>
                </div>

                {/* Delivery summary */}
                <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">Delivery Speed</h4>
                    <button onClick={() => setStep(2)} className="text-xs text-[#007185] dark:text-[#4DB6D0] hover:underline">
                      Change
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {deliveryOption === 'express' ? 'Express (1-2 days)' : deliveryOption === 'standard' ? 'Standard (3-5 days)' : 'Free (5-7 days)'}
                    {' - '}
                    <strong className="text-gray-900 dark:text-white">
                      {deliveryOption === 'free' ? 'FREE' : `R${shippingCost.toFixed(2)}`}
                    </strong>
                  </p>
                </div>

                {/* Items */}
                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Items</h4>
                <div className="space-y-2 mb-4">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <img src={item.product.image} alt="" className="w-12 h-12 object-cover rounded" loading="lazy" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-900 dark:text-white line-clamp-1">{item.product.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        R{(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Next/Place Order button */}
            <button
              onClick={handleNext}
              className="w-full mt-4 bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#EEC200] text-gray-900 text-sm font-medium py-3 px-6 rounded-full border border-[#FCD200] shadow-sm transition-all hover:shadow-md min-h-[44px]"
            >
              {step === 3 ? `Place Order - R${total.toFixed(2)}` : 'Continue'}
            </button>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sticky top-28">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Items ({cart.reduce((c, i) => c + i.quantity, 0)}):</span>
                <span>R{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping:</span>
                <span>{shippingCost > 0 ? `R${shippingCost.toFixed(2)}` : 'FREE'}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Estimated tax:</span>
                <span>R{tax.toFixed(2)}</span>
              </div>
              <hr className="dark:border-gray-700" />
              <div className="flex justify-between font-bold text-gray-900 dark:text-white text-base">
                <span>Order Total:</span>
                <span>R{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
