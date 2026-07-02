import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Search, ShoppingBag, Heart, User, Sun, Moon, Menu, X, Shield } from 'lucide-react';
import { logout } from '../store/authSlice.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { fetchProducts } from '../store/productSlice.js';

export default function Navbar({ onCartToggle, onWishlistToggle }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { darkMode, toggleDarkMode } = useTheme();

  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { cartItems } = useSelector(state => state.cart);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const searchRef = useRef(null);
  const profileRef = useRef(null);

  // Close search/profile on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle live suggestions
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const allMockProds = [
        "Aether Pro ANC Headphones",
        "Quantum Chrono Obsidian",
        "Vanguard Leather Duffel",
        "Primeknit Elite Runner",
        "Helix Minimalist Lounge Chair",
        "Spectra LED Task Light"
      ];
      const filtered = allMockProds.filter(name =>
        name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      dispatch(fetchProducts({ search: searchQuery }));
      navigate(`/shop?search=${searchQuery}`);
      setSearchOpen(false);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (name) => {
    setSearchQuery(name);
    dispatch(fetchProducts({ search: name }));
    navigate(`/shop?search=${name}`);
    setShowSuggestions(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const totalCartQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-royal-600 to-purple-600 text-white text-[10px] xs:text-xs font-medium py-2 px-3 text-center tracking-wide relative z-50 leading-tight">
        <span>✨ REDEFINE LUXURY. GET 15% OFF SITEWIDE WITH CODE <span className="font-bold underline">LUXURY15</span></span>
      </div>

      {/* Main Frosted Header */}
      <header className="sticky top-0 z-40 w-full transition-all duration-300 glass dark:glass-dark border-b border-slate-200/50 dark:border-slate-800/40">
        {/*
          Layout strategy (min-width aware):
          320px → hamburger | logo | [dark-toggle + cart + user]   (3 icons max)
          sm/640px → adds search bar in center area
          821px → full desktop nav
        */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">

          {/* ── Left: Hamburger (mobile only) ── */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[821px]:hidden flex-shrink-0 p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* ── Center-left: Logo ── */}
          <Link
            to="/"
            className="flex-shrink-0 flex items-center"
            aria-label="Aura home"
          >
            {/* Responsive brand name: scales font-size from 320px up */}
            <span
              className="font-heading font-extrabold tracking-[0.15em] sm:tracking-[0.2em] bg-gradient-to-r from-royal-600 via-purple-600 to-accent-orange bg-clip-text text-transparent whitespace-nowrap"
              style={{ fontSize: 'clamp(0.9rem, 4vw, 1.5rem)' }}
            >
              A U R A
            </span>
          </Link>

          {/* ── Center: Desktop Navigation Links ── */}
          <nav className="hidden min-[821px]:flex flex-1 justify-center space-x-6 lg:space-x-8 font-heading text-sm font-medium">
            <Link to="/shop" className="text-slate-600 dark:text-slate-300 hover:text-royal-500 dark:hover:text-royal-500 transition-colors">Shop</Link>
            <Link to="/shop?category=Aura Tech" className="text-slate-600 dark:text-slate-300 hover:text-royal-500 dark:hover:text-royal-500 transition-colors">Tech</Link>
            <Link to="/shop?category=Couture Atelier" className="text-slate-600 dark:text-slate-300 hover:text-royal-500 dark:hover:text-royal-500 transition-colors">Atelier</Link>
            <Link to="/blogs" className="text-slate-600 dark:text-slate-300 hover:text-royal-500 dark:hover:text-royal-500 transition-colors">Blogs</Link>
            <Link to="/contact" className="text-slate-600 dark:text-slate-300 hover:text-royal-500 dark:hover:text-royal-500 transition-colors">Contact</Link>
          </nav>

          {/* ── Right: Action Icons ── */}
          <div className="flex items-center gap-0.5 sm:gap-1 md:gap-2 flex-shrink-0">

            {/* Search Box – hidden on xs, visible sm+ */}
            <div ref={searchRef} className="relative hidden sm:block">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Discover elegance..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  className="w-36 md:w-48 lg:w-64 pl-9 pr-3 py-2 text-sm rounded-full bg-slate-100/70 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-royal-500 border border-slate-200/40 dark:border-slate-800/30 transition-all focus:w-44 md:focus:w-60 lg:focus:w-80"
                />
                <Search size={15} className="absolute left-3 text-slate-400 dark:text-slate-500" />
              </form>

              {/* Suggestions dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3 py-1 font-bold">Suggestions</p>
                  {suggestions.map((name, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(name)}
                      className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-1.5 sm:p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors flex-shrink-0"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Wishlist */}
            <button
              onClick={onWishlistToggle}
              className="flex p-1.5 sm:p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors flex-shrink-0"
            >
              <Heart size={18} />
            </button>

            {/* Cart */}
            <button
              onClick={onCartToggle}
              className="p-1.5 sm:p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors relative flex-shrink-0"
            >
              <ShoppingBag size={18} />
              {totalCartQty > 0 && (
                <span className="absolute top-0 right-0 h-4 min-w-4 px-1 flex items-center justify-center text-[9px] font-bold text-white bg-royal-500 rounded-full animate-pulse">
                  {totalCartQty}
                </span>
              )}
            </button>

            {/* User Profile / Login */}
            <div ref={profileRef} className="relative flex-shrink-0">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center focus:outline-none"
                  >
                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-gradient-to-tr from-royal-500 to-purple-600 text-white flex items-center justify-center font-bold text-xs uppercase shadow-premium hover:scale-105 transition-all">
                      {user?.name ? user.name[0] : <User size={14} />}
                    </div>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-3 duration-250">
                      <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800/50">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">{user?.name}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{user?.email}</p>
                        {user?.role === 'admin' && (
                          <span className="inline-flex items-center space-x-1 mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase">
                            <Shield size={8} /> <span>Admin Console</span>
                          </span>
                        )}
                      </div>

                      <div className="py-1">
                        <Link
                          to="/dashboard"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center px-3.5 py-2 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-xl transition-colors font-medium"
                        >
                          Customer Dashboard
                        </Link>
                        {user?.role === 'admin' && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="flex items-center px-3.5 py-2 text-xs text-royal-500 dark:text-royal-400 hover:bg-royal-500/5 dark:hover:bg-royal-400/5 rounded-xl transition-colors font-semibold"
                          >
                            Admin Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full text-left flex items-center px-3.5 py-2 text-xs text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/5 rounded-xl transition-colors font-medium"
                        >
                          Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to="/login"
                  className="p-1.5 sm:p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors block"
                  aria-label="Login Account"
                >
                  <User size={18} />
                </Link>
              )}
            </div>

          </div>
        </div>

        {/* ── Mobile Navigation Drawer ── */}
        {mobileMenuOpen && (
          <div
            className="min-[821px]:hidden nav-mobile-drawer border-t border-slate-200/40 dark:border-slate-700/60 px-4 pt-4 pb-6 space-y-1 animate-in slide-in-from-top duration-300"
          >
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full mb-3">
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-royal-500 border border-slate-200 dark:border-slate-700"
              />
              <Search size={14} className="absolute left-3 text-slate-400 dark:text-slate-500" />
            </form>

            {/* Nav Links */}
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-1 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:text-royal-500 dark:hover:text-royal-400 transition-colors border-b border-slate-100/60 dark:border-slate-800/60"
            >
              Shop Catalog
            </Link>
            <Link
              to="/shop?category=Aura Tech"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-1 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:text-royal-500 dark:hover:text-royal-400 transition-colors border-b border-slate-100/60 dark:border-slate-800/60"
            >
              Aura Tech
            </Link>
            <Link
              to="/shop?category=Couture Atelier"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-1 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:text-royal-500 dark:hover:text-royal-400 transition-colors border-b border-slate-100/60 dark:border-slate-800/60"
            >
              Couture Atelier
            </Link>
            <Link
              to="/blogs"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-1 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:text-royal-500 dark:hover:text-royal-400 transition-colors border-b border-slate-100/60 dark:border-slate-800/60"
            >
              Editorial
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-1 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:text-royal-500 dark:hover:text-royal-400 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        )}
      </header>
    </>
  );
}