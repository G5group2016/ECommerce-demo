import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Grid, List, SlidersHorizontal, ArrowUpDown, X, Star } from 'lucide-react';
import { fetchProducts, fetchFiltersMeta } from '../store/productSlice.js';
import ProductCard from '../components/ProductCard.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';

export default function Shop({ onWishlistToggle, wishlistItems = [] }) {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Redux state
  const { items: products, filtersMeta, loading } = useSelector(state => state.products);

  // Layout and Filter state
  const [viewMode, setViewMode] = useState('grid'); // grid | list
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Active filters loaded from searchParams
  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const brand = searchParams.get('brand') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = searchParams.get('rating') || '';
  const color = searchParams.get('color') || '';
  const size = searchParams.get('size') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    dispatch(fetchFiltersMeta());
  }, [dispatch]);

  useEffect(() => {
    const filters = { category, search, brand, minPrice, maxPrice, rating, color, size, sort, page };
    dispatch(fetchProducts(filters));
  }, [dispatch, searchParams]);

  const updateParam = (key, val) => {
    const params = new URLSearchParams(searchParams);
    if (val) {
      params.set(key, val);
    } else {
      params.delete(key);
    }
    params.set('page', '1'); // Reset to page 1 on filter change
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  };

  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage)); // Mock local length total support

  // Dynamic values
  const categories = ["All", "Aura Tech", "Couture Atelier", "Living Spaces"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Header / Intro */}
      <div className="border-b border-slate-200/50 dark:border-slate-800/40 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold tracking-tight">Luxury Showroom</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            {search ? `Displaying matches for "${search}"` : "Browse our bespoke portfolios of elite consumer products."}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3.5 self-end md:self-auto">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden flex items-center space-x-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 rounded-xl text-xs font-bold"
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
          </button>

          {/* Grid/List Toggles */}
          <div className="hidden sm:flex items-center bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-xl border border-slate-200/20">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-royal-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              aria-label="Grid View"
            >
              <Grid size={14} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-slate-800 text-royal-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              aria-label="List View"
            >
              <List size={14} />
            </button>
          </div>

          {/* Sort Selection */}
          <div className="relative flex items-center">
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="appearance-none pl-10 pr-8 py-2.5 text-xs bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-xl font-bold focus:outline-none cursor-pointer"
            >
              <option value="newest">Latest Releases</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ArrowUpDown size={14} className="absolute left-3.5 text-slate-400 dark:text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar + Products */}
      <div className="flex gap-8 items-start">

        {/* 1. Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block w-64 flex-shrink-0 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl p-6 space-y-6">
          {/* Category Filter */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-700 dark:text-slate-300">Category</h3>
            <div className="flex flex-col space-y-2">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => updateParam('category', cat === 'All' ? '' : cat)}
                  className={`text-left text-xs font-semibold py-1 hover:text-royal-500 transition-colors ${(category === 'All' && cat === 'All') || category === cat
                    ? 'text-royal-500 font-bold border-l-2 border-royal-500 pl-2'
                    : 'text-slate-500 pl-2'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          {filtersMeta.brands.length > 0 && (
            <div className="space-y-3 border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-700 dark:text-slate-300">Brand</h3>
              <div className="flex flex-col space-y-2">
                <button
                  onClick={() => updateParam('brand', '')}
                  className={`text-left text-xs font-medium ${!brand ? 'text-royal-500 font-bold' : 'text-slate-500'}`}
                >
                  All Brands
                </button>
                {filtersMeta.brands.map((b, idx) => (
                  <button
                    key={idx}
                    onClick={() => updateParam('brand', b)}
                    className={`text-left text-xs font-medium hover:text-royal-500 ${brand === b ? 'text-royal-500 font-bold' : 'text-slate-500'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Dots Filter */}
          {filtersMeta.colors.length > 0 && (
            <div className="space-y-3 border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <h3 className="text-xs uppercase font-bold tracking-wider text-slate-700 dark:text-slate-300">Color Swatch</h3>
              <div className="flex flex-wrap gap-2.5">
                {filtersMeta.colors.map((c, idx) => (
                  <button
                    key={idx}
                    onClick={() => updateParam('color', color === c ? '' : c)}
                    className={`h-5 w-5 rounded-full border border-slate-300/40 relative hover:scale-110 active:scale-90 transition-transform ${color === c ? 'ring-2 ring-royal-500 ring-offset-2 dark:ring-offset-slate-900' : ''}`}
                    style={{ backgroundColor: c }}
                    aria-label={`Filter color ${c}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Star Rating Filter */}
          <div className="space-y-3 border-t border-slate-100 dark:border-slate-800/60 pt-4">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-700 dark:text-slate-300">Minimum Rating</h3>
            <div className="flex flex-col space-y-1.5">
              {[5, 4, 3].map((stars) => (
                <button
                  key={stars}
                  onClick={() => updateParam('rating', rating === String(stars) ? '' : String(stars))}
                  className={`flex items-center space-x-1.5 text-xs text-left ${rating === String(stars) ? 'text-royal-500 font-bold' : 'text-slate-500'}`}
                >
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={11} fill={idx < stars ? "currentColor" : "none"} className={idx < stars ? "text-yellow-500" : "text-slate-300"} />
                    ))}
                  </div>
                  <span>& Up</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Action */}
          <button
            onClick={clearFilters}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-100 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors"
          >
            Clear Filters
          </button>
        </aside>

        {/* 2. Products List Container */}
        <div className="flex-grow space-y-8">

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, idx) => <SkeletonCard key={idx} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl">
              <p className="text-sm font-semibold text-slate-500">No items match your selected filters.</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-5 py-2.5 bg-royal-500 hover:bg-royal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Clear all filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isWishlist={wishlistItems.some(item => item._id === product._id)}
                  onWishlistToggle={onWishlistToggle}
                />
              ))}
            </div>
          ) : (
            // List View Layout
            <div className="space-y-6">
              {products.map((product) => {
                const discount = product.discountPrice > 0 ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;
                return (
                  <div key={product._id} className="flex flex-col sm:flex-row gap-6 p-4 bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 rounded-2xl overflow-hidden hover:shadow-premium transition-shadow duration-300">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="h-44 w-full sm:w-44 object-cover rounded-xl bg-slate-50"
                    />
                    <div className="flex-grow flex flex-col justify-between py-1">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                          <span>{product.brand}</span>
                          <span>{product.category}</span>
                        </div>
                        <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">{product.name}</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-body line-clamp-2">{product.description}</p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-baseline space-x-2">
                          {product.discountPrice > 0 ? (
                            <>
                              <span className="text-base font-bold text-slate-900 dark:text-white">${product.discountPrice.toFixed(2)}</span>
                              <span className="text-xs text-slate-400 dark:text-slate-500 line-through">${product.price.toFixed(2)}</span>
                            </>
                          ) : (
                            <span className="text-base font-bold text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
                          )}
                        </div>
                        <button
                          onClick={() => onWishlistToggle(product)}
                          className="text-xs font-bold text-royal-500 uppercase tracking-widest hover:underline"
                        >
                          View product details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Simple Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 pt-6">
              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePageChange(idx + 1)}
                  className={`h-8 w-8 text-xs font-bold rounded-lg transition-colors ${page === idx + 1 ? 'bg-royal-500 text-white' : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700'}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Mobile Drawer (Sidebar) Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 bg-white dark:bg-slate-950 p-6 flex flex-col h-full overflow-y-auto animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-sm font-bold font-heading uppercase tracking-wider">Product Filters</h2>
              <button onClick={() => setSidebarOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-6 pt-6 flex-grow">
              {/* Category */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider">Category</h3>
                <div className="flex flex-col space-y-2">
                  {categories.map((cat, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        updateParam('category', cat === 'All' ? '' : cat);
                        setSidebarOpen(false);
                      }}
                      className={`text-left text-xs ${category === cat || (category === 'All' && cat === 'All') ? 'text-royal-500 font-bold' : 'text-slate-500'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Star Rating */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider">Rating</h3>
                <div className="flex flex-col space-y-2">
                  {[5, 4, 3].map((stars) => (
                    <button
                      key={stars}
                      onClick={() => {
                        updateParam('rating', rating === String(stars) ? '' : String(stars));
                        setSidebarOpen(false);
                      }}
                      className={`flex items-center space-x-1.5 text-xs text-left ${rating === String(stars) ? 'text-royal-500 font-bold' : 'text-slate-500'}`}
                    >
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => <Star key={i} size={11} fill={i < stars ? "currentColor" : "none"} className={i < stars ? "text-yellow-500" : "text-slate-300"} />)}
                      </div>
                      <span>& Up</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <button
              onClick={() => {
                clearFilters();
                setSidebarOpen(false);
              }}
              className="mt-auto py-3 bg-slate-900 dark:bg-royal-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
