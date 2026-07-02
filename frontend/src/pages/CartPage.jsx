import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus, Tag, HelpCircle } from 'lucide-react';
import { updateQuantity, removeFromCart, applyCouponCode, removeCoupon } from '../store/cartSlice.js';
import toast from 'react-hot-toast';

export default function CartPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems, itemsPrice, shippingPrice, taxPrice, discountAmount, totalPrice, coupon } = useSelector(state => state.cart);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-extrabold tracking-tight">Acquisition Cart</h1>
        <p className="text-xs text-slate-400 mt-1">Review your luxury choices before finalizing checkout.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl space-y-4">
          <div className="h-16 w-16 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 mx-auto">
            <ShoppingBag size={28} />
          </div>
          <div>
            <h3 className="text-sm font-bold">Your cart is empty</h3>
            <p className="text-xs text-slate-400 mt-1">Browse our showroom to add items.</p>
          </div>
          <Link 
            to="/shop"
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-royal-500 hover:bg-royal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            <span>Explore Shop</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* List of Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-2xl gap-4"
              >
                {/* Thumbnail info */}
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  <img src={item.image} alt={item.name} className="h-16 w-16 object-cover rounded-xl bg-slate-100" />
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold truncate pr-4">{item.name}</h3>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5">
                      Color: {item.color} / Size: {item.size}
                    </p>
                  </div>
                </div>

                {/* Adjust Qty */}
                <div className="flex items-center space-x-3 self-end sm:self-auto">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold sm:hidden mr-2">Quantity</span>
                  <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-xl p-0.5">
                    <button 
                      onClick={() => handleQtyChange(item, -1)}
                      className="px-2.5 py-1 text-slate-400 hover:text-slate-600"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="px-2 text-xs font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => handleQtyChange(item, 1)}
                      className="px-2.5 py-1 text-slate-400 hover:text-slate-600"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>

                {/* Pricing & delete */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold sm:hidden">Subtotal</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button 
                      onClick={() => handleRemove(item)}
                      className="p-2 bg-slate-100 dark:bg-slate-900 rounded-lg hover:text-rose-500 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Summary panel */}
          <div className="lg:col-span-1 p-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider">Order Summary</h3>

            {/* Fees */}
            <div className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">${itemsPrice.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-500 font-medium">
                  <span className="flex items-center space-x-1"><Tag size={12} /> <span>Discount Code Applied</span></span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Luxury Purchase Tax (8%)</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">${taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Courier</span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-slate-900 dark:text-white pt-3 border-t border-slate-100 dark:border-slate-800">
                <span>Total Amount Due</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Coupon offer banner alert */}
            {itemsPrice < 250 && (
              <div className="p-3 bg-royal-500/10 border border-royal-500/20 text-royal-500 rounded-xl text-[10px] leading-relaxed">
                💡 Add <b>${(250 - itemsPrice).toFixed(2)}</b> more to your order to unlock <b>FREE SHIPPING!</b>
              </div>
            )}

            {/* CTA */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-premium transition-all hover:scale-[1.02]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
