import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { addToCart } from '../store/cartSlice.js';
import toast from 'react-hot-toast';

export default function ProductCard({ product, onWishlistToggle, isWishlist = false }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(state => state.auth);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Default variants
    const color = product.variants?.colors?.[0] || 'Standard';
    const size = product.variants?.sizes?.[0] || 'Standard';
    
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      price: product.discountPrice > 0 ? product.discountPrice : product.price,
      image: product.images?.[0] || '',
      quantity: 1,
      color,
      size
    }));

    toast.success(`${product.name} added to cart`, {
      style: {
        background: '#0f172a',
        color: '#fff',
        borderRadius: '12px'
      }
    });
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlistToggle(product);
  };

  const discountAmount = product.discountPrice > 0 ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;

  return (
    <div className="group relative bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 rounded-2xl overflow-hidden hover:shadow-premium transition-all duration-300 flex flex-col h-full">
      
      {/* Product Image Frame */}
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden aspect-[4/5] bg-slate-50 dark:bg-slate-950/20">
        
        {/* Discount Badge */}
        {discountAmount > 0 && (
          <span className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-rose-500 text-white text-[9px] font-bold uppercase tracking-widest rounded-full shadow-premium">
            -{discountAmount}% OFF
          </span>
        )}

        {/* Favorite Icon */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-4 right-4 z-10 p-2.5 rounded-full border transition-all ${
            isWishlist 
              ? 'bg-rose-50 border-rose-100 text-rose-500 dark:bg-rose-950/40 dark:border-rose-900/40' 
              : 'bg-white/85 dark:bg-slate-900/85 border-slate-100 dark:border-slate-800 hover:scale-105 text-slate-400 hover:text-rose-500'
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart size={14} fill={isWishlist ? "currentColor" : "none"} className={isWishlist ? "animate-pulse" : ""} />
        </button>

        {/* Image tag with zoom effect */}
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Hover quick add overlay panel */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button
            onClick={handleAddToCart}
            className="flex items-center space-x-2 px-5 py-2.5 bg-white text-slate-900 hover:bg-royal-500 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            <ShoppingBag size={12} />
            <span>Quick Purchase</span>
          </button>
        </div>

      </Link>

      {/* Info Frame */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* Brand & Category row */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-semibold mb-1">
          <span>{product.brand}</span>
          <span>{product.category}</span>
        </div>

        {/* Product Title */}
        <h3 className="font-heading font-semibold text-sm text-slate-800 dark:text-slate-100 line-clamp-1 mb-2 group-hover:text-royal-500 transition-colors">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        {/* Rating and price row */}
        <div className="flex items-center justify-between mt-auto pt-2">
          
          {/* Prices block */}
          <div className="flex items-baseline space-x-2">
            {product.discountPrice > 0 ? (
              <>
                <span className="text-sm font-bold text-slate-900 dark:text-white">${product.discountPrice.toFixed(2)}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500 line-through">${product.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="text-sm font-bold text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-1">
            <Star size={12} fill="#eab308" className="text-yellow-500" />
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{product.ratings || '5.0'}</span>
          </div>

        </div>

      </div>

    </div>
  );
}
