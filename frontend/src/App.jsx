import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { X, Trash2, ShoppingBag, Share2, Heart } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

// Pages
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import CartPage from './pages/CartPage.jsx';
import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Contact from './pages/Contact.jsx';
import Faqs from './pages/Faqs.jsx';
import Blogs from './pages/Blogs.jsx';

// Components
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import SideCart from './components/SideCart.jsx';

// Redux & Actions
import { addToCart } from './store/cartSlice.js';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const dispatch = useDispatch();

  // Local state for slide overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('aura_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const handleWishlistToggle = (product) => {
    let updated;
    const exists = wishlistItems.find(item => item._id === product._id);
    if (exists) {
      updated = wishlistItems.filter(item => item._id !== product._id);
      toast.error(`${product.name} removed from wishlist`, {
        style: { background: '#0f172a', color: '#fff', borderRadius: '12px' }
      });
    } else {
      updated = [...wishlistItems, product];
      toast.success(`${product.name} added to wishlist!`, {
        icon: '💖',
        style: { background: '#0f172a', color: '#fff', borderRadius: '12px' }
      });
    }
    setWishlistItems(updated);
    localStorage.setItem('aura_wishlist', JSON.stringify(updated));
  };

  const handleMoveToCart = (product) => {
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

    // Remove from wishlist
    const updated = wishlistItems.filter(item => item._id !== product._id);
    setWishlistItems(updated);
    localStorage.setItem('aura_wishlist', JSON.stringify(updated));
    setWishlistOpen(false);
    setCartOpen(true);

    toast.success("Moved to cart", {
      style: { background: '#0f172a', color: '#fff', borderRadius: '12px' }
    });
  };

  const handleShareWishlist = () => {
    navigator.clipboard.writeText(window.location.origin + '/shop');
    toast.success("Wishlist share link copied to clipboard!", {
      icon: '🔗',
      style: { background: '#0f172a', color: '#fff', borderRadius: '12px' }
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Toaster position="bottom-right" reverseOrder={false} />

      {/* Dynamic Navbar */}
      <Navbar
        onCartToggle={() => setCartOpen(prev => !prev)}
        onWishlistToggle={() => setWishlistOpen(prev => !prev)}
      />

      {/* Main Pages Router */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home onWishlistToggle={handleWishlistToggle} wishlistItems={wishlistItems} />} />
          <Route path="/shop" element={<Shop onWishlistToggle={handleWishlistToggle} wishlistItems={wishlistItems} />} />
          <Route path="/product/:slug" element={<ProductDetails onWishlistToggle={handleWishlistToggle} wishlistItems={wishlistItems} />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/blogs" element={<Blogs />} />
        </Routes>
      </main>

      {/* Footer Branding */}
      <Footer />

      {/* Interactive Cart overlay drawer */}
      <SideCart isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Animated Wishlist Drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setWishlistOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">

              <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <h2 className="text-base font-bold font-heading text-slate-950 dark:text-white flex items-center space-x-2">
                  <Heart size={18} className="text-rose-500 fill-rose-500" />
                  <span>Your Wishlist Catalog</span>
                </h2>
                <button
                  onClick={() => setWishlistOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-grow overflow-y-auto px-6 py-4 space-y-4">
                {wishlistItems.length === 0 ? (
                  <div className="h-64 flex flex-col items-center justify-center text-center space-y-4 pt-12">
                    <Heart size={28} className="text-slate-350" />
                    <div>
                      <h3 className="text-sm font-bold">Your wishlist is empty</h3>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Tap hearts on cards to cache items.</p>
                    </div>
                  </div>
                ) : (
                  wishlistItems.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-900/25 border border-slate-100 dark:border-slate-800/20 rounded-xl">
                      <img src={item.images?.[0]} alt="" className="h-14 w-14 object-cover rounded-lg bg-slate-150" />
                      <div className="flex-grow min-w-0">
                        <h4 className="text-xs font-bold truncate pr-3">{item.name}</h4>
                        <p className="text-xs font-bold text-slate-800 dark:text-white mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <button
                          onClick={() => handleMoveToCart(item)}
                          className="p-2 bg-royal-500 text-white rounded-lg hover:bg-royal-600 transition-colors"
                          title="Move to Cart"
                        >
                          <ShoppingBag size={12} />
                        </button>
                        <button
                          onClick={() => handleWishlistToggle(item)}
                          className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {wishlistItems.length > 0 && (
                <div className="border-t border-slate-100 dark:border-slate-850 px-6 py-4 bg-slate-50 dark:bg-slate-950">
                  <button
                    onClick={handleShareWishlist}
                    className="w-full flex items-center justify-center space-x-2 py-3 border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider"
                  >
                    <Share2 size={14} />
                    <span>Share Wishlist Portfolio</span>
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}