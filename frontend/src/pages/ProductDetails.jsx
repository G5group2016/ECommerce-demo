import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Star, Heart, Check, HelpCircle, Truck, RefreshCw } from 'lucide-react';
import { fetchProductDetails, addProductReview, fetchProducts } from '../store/productSlice.js';
import { addToCart } from '../store/cartSlice.js';
import Loader from '../components/Loader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import toast from 'react-hot-toast';

export default function ProductDetails({ onWishlistToggle, wishlistItems = [] }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State
  const { currentItem: product, currentReviews: reviews, items: relatedProducts, detailLoading } = useSelector(state => state.products);
  const { isAuthenticated, user } = useSelector(state => state.auth);

  const [activeImage, setActiveImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (slug) {
      dispatch(fetchProductDetails(slug));
    }
  }, [dispatch, slug]);

  useEffect(() => {
    if (product) {
      if (product.images?.length > 0) {
        setActiveImage(product.images[0]);
      }
      if (product.variants?.colors?.length > 0) {
        setSelectedColor(product.variants.colors[0]);
      }
      if (product.variants?.sizes?.length > 0) {
        setSelectedSize(product.variants.sizes[0]);
      }
      // Load related products of same category
      dispatch(fetchProducts({ category: product.category, limit: 4 }));
    }
  }, [product, dispatch]);

  const handleAddToCart = () => {
    if (!product) return;
    
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      price: product.discountPrice > 0 ? product.discountPrice : product.price,
      image: product.images?.[0] || '',
      quantity,
      color: selectedColor || 'Standard',
      size: selectedSize || 'Standard'
    }));

    toast.success(`${product.name} added to cart`, {
      style: {
        background: '#0f172a',
        color: '#fff',
        borderRadius: '12px'
      }
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error("Please login to write a review");
      navigate('/login');
      return;
    }
    if (!comment.trim()) {
      toast.error("Review comment cannot be empty");
      return;
    }

    dispatch(addProductReview({ productId: product._id, rating, comment }))
      .unwrap()
      .then(() => {
        toast.success("Review posted successfully!");
        setComment('');
        setRating(5);
      })
      .catch((err) => {
        toast.error(err || "Failed to submit review");
      });
  };

  if (detailLoading || !product) {
    return <Loader fullPage />;
  }

  const isWishlist = wishlistItems.some(item => item._id === product._id);
  const discountPercent = product.discountPrice > 0 ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;
  
  // Filter out self from related products
  const finalRelated = relatedProducts.filter(p => p._id !== product._id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* 1. Main Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Photo Gallery Frame */}
        <div className="space-y-4">
          <div className="aspect-[4/5] rounded-3xl bg-slate-50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-800/40 overflow-hidden relative">
            <img 
              src={activeImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            {discountPercent > 0 && (
              <span className="absolute top-6 left-6 px-3 py-1 bg-rose-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                -{discountPercent}% OFF
              </span>
            )}
          </div>
          {/* Thumbnails Row */}
          {product.images?.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-20 rounded-2xl overflow-hidden border-2 transition-all bg-slate-50 ${activeImage === img ? 'border-royal-500 ring-2 ring-royal-500/20' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details Columns */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 uppercase tracking-widest font-bold">
              <span>{product.brand}</span>
              <span>SKU: {product.sku}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight">{product.name}</h1>
            {/* Rating Stars row */}
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.round(product.ratings) ? "currentColor" : "none"} className="text-yellow-500" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">({product.numReviews} Client reviews)</span>
            </div>
          </div>

          {/* Price Block */}
          <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200/20 dark:border-slate-800/40 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Price</p>
              <div className="flex items-baseline space-x-3">
                {product.discountPrice > 0 ? (
                  <>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">${product.discountPrice.toFixed(2)}</span>
                    <span className="text-sm text-slate-400 line-through">${product.price.toFixed(2)}</span>
                  </>
                ) : (
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
                )}
              </div>
            </div>
            {/* Stock indicator */}
            <div className="text-right">
              <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${product.stock > 10 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <span>{product.stock > 10 ? 'Available' : `Only ${product.stock} items left`}</span>
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-body">{product.description}</p>

          {/* Variants Block */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800/50">
            {/* Colors */}
            {product.variants?.colors?.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-700 dark:text-slate-300">Selected Color</span>
                <div className="flex space-x-2">
                  {product.variants.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(c)}
                      className={`h-7 w-7 rounded-full border relative hover:scale-105 active:scale-95 transition-transform ${selectedColor === c ? 'ring-2 ring-royal-500 ring-offset-2 dark:ring-offset-slate-950' : 'border-slate-200'}`}
                      style={{ backgroundColor: c }}
                      aria-label={`Select color ${c}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.variants?.sizes?.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-700 dark:text-slate-300">Selected Size</span>
                <div className="flex space-x-2">
                  {product.variants.sizes.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all uppercase ${selectedSize === s ? 'border-royal-500 bg-royal-500/5 text-royal-500' : 'border-slate-200 hover:bg-slate-100 text-slate-600'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions panel */}
          <div className="flex items-center space-x-4 pt-6">
            {/* Quantity */}
            <div className="flex items-center border border-slate-200 rounded-2xl p-1">
              <button 
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="px-3.5 py-2 font-bold text-slate-500"
              >
                -
              </button>
              <span className="px-3 text-sm font-bold">{quantity}</span>
              <button 
                onClick={() => setQuantity(prev => prev + 1)}
                className="px-3.5 py-2 font-bold text-slate-500"
              >
                +
              </button>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={handleAddToCart}
              className="flex-grow flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-premium hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              <ShoppingBag size={14} />
              <span>Purchase Portfolio</span>
            </button>

            {/* Wishlist Heart */}
            <button
              onClick={() => onWishlistToggle(product)}
              className={`p-4 rounded-2xl border transition-all ${isWishlist ? 'bg-rose-50 border-rose-100 text-rose-500 dark:bg-rose-950/40 dark:border-rose-900/40' : 'bg-slate-100 dark:bg-slate-900 text-slate-400 hover:text-rose-500 border-transparent'}`}
              aria-label="Add to Wishlist"
            >
              <Heart size={16} fill={isWishlist ? "currentColor" : "none"} />
            </button>
          </div>

        </div>

      </div>

      {/* 2. Client Reviews & Feedback Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12 border-t border-slate-100 dark:border-slate-800/60">
        
        {/* Left Side: Summary and input form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-heading font-extrabold tracking-tight">Client Feedback</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500">Provide feedback regarding your acquisition to assist other collectors.</p>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-4 p-5 rounded-2xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Select Rating</label>
              <div className="flex space-x-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star size={18} fill={num <= rating ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="comment" className="text-xs font-bold text-slate-600">Review Message</label>
              <textarea
                id="comment"
                placeholder="Share your experience..."
                rows="4"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full pl-3 pr-2 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-900 dark:bg-royal-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Post Feedback
            </button>
          </form>
        </div>

        {/* Right Side: Reviews listing */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Reviews ({reviews.length})</h3>
          {reviews.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 dark:bg-slate-900/10 border border-slate-100 rounded-2xl text-slate-400 text-xs">
              No testimonials yet. Be the first to express your thoughts.
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((rev, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-850 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{rev.name}</h4>
                      <span className="text-[9px] text-slate-400">{new Date(rev.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} fill={i < rev.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-body">{rev.comment}</p>
                  
                  {/* Replied block */}
                  {rev.replies && rev.replies.map((reply, rIdx) => (
                    <div key={rIdx} className="pl-4 border-l-2 border-royal-500/50 mt-3 pt-1 space-y-1">
                      <p className="text-[10px] font-bold text-royal-500">{reply.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 italic">"{reply.comment}"</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

      </section>

      {/* 3. Related Products Grid */}
      {finalRelated.length > 0 && (
        <section className="space-y-8 pt-12 border-t border-slate-100 dark:border-slate-800/60">
          <h2 className="text-2xl font-heading font-extrabold tracking-tight text-center">Collectors Also Acquired</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {finalRelated.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                isWishlist={wishlistItems.some(item => item._id === p._id)}
                onWishlistToggle={onWishlistToggle}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
