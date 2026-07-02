import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { updateQuantity, removeFromCart, applyCouponCode, removeCoupon } from '../store/cartSlice.js';
import toast from 'react-hot-toast';

export default function SideCart({ isOpen, onClose }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { cartItems, itemsPrice, shippingPrice, taxPrice, discountAmount, totalPrice, coupon, loading } = useSelector(state => state.cart);
  const [couponCode, setCouponCode] = useState('');

  const handleQtyChange = (item, delta) => {
    dispatch(updateQuantity({
      product: item.product,
      color: item.color,
      size: item.size,
      quantity: item.quantity + delta
    }));
  };

  const handleRemove = (item) => {
    dispatch(removeFromCart({
      product: item.product,
      color: item.color,
      size: item.size
    }));
    toast.error("Item removed from cart");
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      dispatch(applyCouponCode(couponCode))
        .unwrap()
        .then(() => {
          toast.success("Promo code applied!");
          setCouponCode('');
        })
        .catch((err) => {
          toast.error(err || "Failed to apply coupon");
        });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Sliding Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-950 border-l border-slate-200/50 dark:border-slate-800/40 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between">
            <h2 className="text-base font-bold font-heading text-slate-950 dark:text-white flex items-center space-x-2">
              <ShoppingBag size={18} className="text-royal-500" />
              <span>Your Shopping Cart</span>
            </h2>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
            >
              <X size={18} />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-grow overflow-y-auto px-6 py-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-4 pt-12">
                <div className="h-16 w-16 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400">
                  <ShoppingBag size={28} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Your bag is empty</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Add items from the catalog to get started.</p>
                </div>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-900/25 border border-slate-100 dark:border-slate-800/20 rounded-xl">
                  {/* Thumbnail */}
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="h-16 w-16 object-cover rounded-lg bg-slate-200 dark:bg-slate-950"
                  />
                  {/* Title & info */}
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{item.name}</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 uppercase tracking-wider">
                      {item.color} / {item.size}
                    </p>
                    {/* Quantity selectors */}
                    <div className="flex items-center space-x-2.5 mt-2">
                      <button 
                        onClick={() => handleQtyChange(item, -1)}
                        className="p-1 rounded bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="text-xs font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => handleQtyChange(item, 1)}
                        className="p-1 rounded bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                  {/* Pricing and delete */}
                  <div className="text-right flex flex-col justify-between h-16">
                    <button 
                      onClick={() => handleRemove(item)}
                      className="text-slate-400 hover:text-rose-500 self-end p-1 transition-colors"
                      aria-label="Remove Item"
                    >
                      <Trash2 size={12} />
                    </button>
                    <span className="text-xs font-bold text-slate-800 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Bottom summaries */}
          {cartItems.length > 0 && (
            <div className="border-t border-slate-100 dark:border-slate-850 px-6 py-5 bg-slate-50 dark:bg-slate-950 space-y-4">
              
              {/* Promo Code Input */}
              {coupon ? (
                <div className="flex items-center justify-between px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-xs">
                  <div className="flex items-center space-x-1.5 font-semibold">
                    <Tag size={12} />
                    <span>Applied: {coupon.code} (-{coupon.discountType === 'percentage' ? `${coupon.discountAmount}%` : `$${coupon.discountAmount}`})</span>
                  </div>
                  <button 
                    onClick={() => dispatch(removeCoupon())}
                    className="font-bold underline uppercase text-[10px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Enter Promo Code (e.g. LUXURY15)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-grow pl-3 pr-2 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-royal-500"
                  />
                  <button 
                    type="submit"
                    disabled={loading || !couponCode}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-royal-500 dark:hover:bg-royal-600 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Invoice Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">${itemsPrice.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-500">
                    <span>Discount</span>
                    <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Luxury Tax (8%)</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">${taxPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                  <span>Total Due</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  onClose();
                  navigate('/checkout');
                }}
                className="w-full flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-premium transition-all hover:scale-[1.02]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
