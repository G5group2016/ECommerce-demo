import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ShieldCheck, Plus, Pencil, Trash2, ShieldAlert, X, DollarSign, ShoppingBag, Box, Users } from 'lucide-react';
import { fetchProducts, adminDeleteProduct, adminCreateProduct, adminUpdateProduct } from '../store/productSlice.js';
import Loader from '../components/Loader.jsx';
import toast from 'react-hot-toast';

const COLORS = ['#2563eb', '#8b5cf6', '#f97316', '#10b981'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const { items: products } = useSelector(state => state.products);

  // Component states
  const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0, totalProducts: 0, totalUsers: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [salesTrend, setSalesTrend] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
  const [stockWarnings, setStockWarnings] = useState([]);
  const [ordersList, setOrdersList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sub Tab state: 'stats' | 'products' | 'orders'
  const [subTab, setSubTab] = useState('stats');

  // Product Modal Form states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editProductMode, setEditProductMode] = useState(false);
  const [targetProductId, setTargetProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', price: '', discountPrice: '', category: 'Aura Tech', brand: '', stock: '', description: '', images: ''
  });

  // Verify Admin credentials
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (user?.role !== 'admin') {
      toast.error("Access Denied: Admins Only");
      navigate('/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  const loadAdminData = () => {
    setLoading(true);
    const token = localStorage.getItem('aura_token');
    
    // 1. Fetch dashboard aggregates
    fetch('/api/dashboard/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStats(data.stats);
          setRecentOrders(data.recentOrders);
          setSalesTrend(data.salesTrend);
          setCategorySales(data.categorySales);
          setStockWarnings(data.stockWarnings);
        }
      })
      .catch(() => {
        // Fallback: local db stats
        try {
          const mockData = JSON.parse(localStorage.getItem('aura_orders')) || [];
          const productsMock = JSON.parse(localStorage.getItem('aura_products')) || [];
          const usersMock = JSON.parse(localStorage.getItem('aura_users')) || [];
          
          const paid = mockData.filter(o => o.isPaid || o.status === 'Delivered');
          const totalRevenue = paid.reduce((sum, o) => sum + o.totalPrice, 0);

          setStats({
            totalRevenue: parseFloat(totalRevenue.toFixed(2)),
            totalOrders: mockData.length,
            totalProducts: productsMock.length,
            totalUsers: usersMock.filter(u => u.role === 'user').length
          });

          setRecentOrders(mockData.slice(0, 5));
          setStockWarnings(productsMock.filter(p => p.stock < 10));

          // Mock trend chart
          setSalesTrend([
            { name: 'Jan', sales: 15000 }, { name: 'Feb', sales: 18500 },
            { name: 'Mar', sales: 16000 }, { name: 'Apr', sales: 21000 },
            { name: 'May', sales: 24900 }, { name: 'Jun', sales: 29000 }
          ]);

          // Mock category chart
          const cats = {};
          productsMock.forEach(p => cats[p.category] = (cats[p.category] || 0) + 1);
          setCategorySales(Object.keys(cats).map(k => ({ name: k, value: cats[k] })));
        } catch (e) {}
      });

    // 2. Fetch all orders
    fetch('/api/orders', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setOrdersList(data.orders);
        }
        setLoading(false);
      })
      .catch(() => {
        try {
          const mockData = JSON.parse(localStorage.getItem('aura_orders')) || [];
          const usersMock = JSON.parse(localStorage.getItem('aura_users')) || [];
          const formatted = mockData.map(o => {
            const u = usersMock.find(usr => usr._id === o.user);
            return { ...o, user: { name: u?.name || 'Customer', email: u?.email || '' } };
          });
          setOrdersList(formatted);
        } catch (e) {}
        setLoading(false);
      });

    // 3. Load catalog
    dispatch(fetchProducts({}));
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAdminData();
    }
  }, [user, dispatch]);

  const handleUpdateOrderStatus = (orderId, status) => {
    const token = localStorage.getItem('aura_token');
    fetch(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          toast.success(`Order status updated to ${status}`);
          loadAdminData();
        }
      })
      .catch(() => {
        // Fallback update
        try {
          const orders = JSON.parse(localStorage.getItem('aura_orders')) || [];
          const idx = orders.findIndex(o => o._id === orderId);
          if (idx !== -1) {
            orders[idx].status = status;
            if (status === 'Delivered') {
              orders[idx].isDelivered = true;
              orders[idx].deliveredAt = new Date().toISOString();
            }
            localStorage.setItem('aura_orders', JSON.stringify(orders));
            toast.success(`Order status updated to ${status}`);
            loadAdminData();
          }
        } catch (e) {}
      });
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(adminDeleteProduct(productId))
        .unwrap()
        .then(() => {
          toast.error("Product deleted successfully");
          loadAdminData();
        });
    }
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...productForm,
      price: parseFloat(productForm.price),
      discountPrice: productForm.discountPrice ? parseFloat(productForm.discountPrice) : 0,
      stock: parseInt(productForm.stock),
      images: [productForm.images || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600']
    };

    if (editProductMode) {
      dispatch(adminUpdateProduct({ productId: targetProductId, productData: data }))
        .unwrap()
        .then(() => {
          toast.success("Product updated successfully!");
          setShowProductModal(false);
          loadAdminData();
        });
    } else {
      dispatch(adminCreateProduct(data))
        .unwrap()
        .then(() => {
          toast.success("Product created successfully!");
          setShowProductModal(false);
          loadAdminData();
        });
    }
  };

  const openCreateModal = () => {
    setEditProductMode(false);
    setProductForm({ name: '', price: '', discountPrice: '', category: 'Aura Tech', brand: '', stock: '', description: '', images: '' });
    setShowProductModal(true);
  };

  const openEditModal = (p) => {
    setEditProductMode(true);
    setTargetProductId(p._id);
    setProductForm({
      name: p.name,
      price: p.price,
      discountPrice: p.discountPrice || '',
      category: p.category,
      brand: p.brand,
      stock: p.stock,
      description: p.description,
      images: p.images?.[0] || ''
    });
    setShowProductModal(true);
  };

  if (loading) return <Loader fullPage />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[80vh]">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold tracking-tight flex items-center space-x-2">
            <ShieldCheck size={28} className="text-royal-500" />
            <span>Maison Console Dashboard</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Acquisition statistics, inventory ledgers, and order fulfillment controllers.</p>
        </div>

        {/* Global trigger */}
        <button
          onClick={openCreateModal}
          className="flex items-center space-x-1.5 px-4 py-2.5 bg-royal-500 hover:bg-royal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider self-start sm:self-auto"
        >
          <Plus size={14} />
          <span>New Product Portfolio</span>
        </button>
      </div>

      {/* Counters Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Revenues", value: `$${stats.totalRevenue.toFixed(2)}`, icon: <DollarSign size={20} className="text-royal-500" /> },
          { label: "Orders Logged", value: stats.totalOrders, icon: <ShoppingBag size={20} className="text-purple-500" /> },
          { label: "Items Stocked", value: stats.totalProducts, icon: <Box size={20} className="text-accent-orange" /> },
          { label: "Customers Pool", value: stats.totalUsers, icon: <Users size={20} className="text-accent-emerald" /> }
        ].map((item, idx) => (
          <div key={idx} className="p-5 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{item.label}</p>
              <h3 className="text-xl sm:text-2xl font-heading font-black mt-1">{item.value}</h3>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">{item.icon}</div>
          </div>
        ))}
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex space-x-4 border-b border-slate-100 dark:border-slate-850 pb-2">
        <button
          onClick={() => setSubTab('stats')}
          className={`pb-2 text-xs font-bold uppercase tracking-wider ${subTab === 'stats' ? 'text-royal-500 border-b-2 border-royal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Analytics Charts
        </button>
        <button
          onClick={() => setSubTab('products')}
          className={`pb-2 text-xs font-bold uppercase tracking-wider ${subTab === 'products' ? 'text-royal-500 border-b-2 border-royal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Product ledger ({products.length})
        </button>
        <button
          onClick={() => setSubTab('orders')}
          className={`pb-2 text-xs font-bold uppercase tracking-wider ${subTab === 'orders' ? 'text-royal-500 border-b-2 border-royal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Order fulfillment ({ordersList.length})
        </button>
      </div>

      {/* SUB-TABS VIEWER */}
      <div>
        
        {/* TAB 1: ANALYTICS AND WARNINGS */}
        {subTab === 'stats' && (
          <div className="space-y-8">
            {/* Recharts graphs columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sales line graph */}
              <div className="lg:col-span-2 p-6 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl space-y-4">
                <h3 className="text-xs uppercase font-bold tracking-wider">Revenue Curves Trend ($)</h3>
                <div className="h-64 text-xs font-medium">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesTrend}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" opacity={0.1} />
                      <XAxis dataKey="name" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ background: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }} />
                      <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category pie chart */}
              <div className="lg:col-span-1 p-6 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl space-y-4 flex flex-col justify-between">
                <h3 className="text-xs uppercase font-bold tracking-wider">Category Shares</h3>
                <div className="h-44 text-xs font-medium flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={categorySales} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                        {categorySales.map((entry, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center flex-wrap gap-4 text-[10px]">
                  {categorySales.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-1">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                      <span className="font-semibold text-slate-500">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stock warnings row */}
            {stockWarnings.length > 0 && (
              <div className="p-4 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs space-y-2">
                <div className="flex items-center space-x-1.5 font-bold uppercase tracking-wider">
                  <ShieldAlert size={16} /> <span>Low Stock Level Alert Warning</span>
                </div>
                <ul className="list-disc pl-5 text-[10px] space-y-1">
                  {stockWarnings.map(p => (
                    <li key={p._id}>Product <b>{p.name}</b> (SKU: {p.sku}) is running low on stock. Current level: <b>{p.stock} items</b>.</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PRODUCTS CRUD TABLE */}
        {subTab === 'products' && (
          <div className="p-6 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase text-slate-400 font-bold">
                  <th className="pb-3">Product Name</th>
                  <th className="pb-3">SKU</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">Stock</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                {products.map(p => (
                  <tr key={p._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20">
                    <td className="py-4 font-bold flex items-center space-x-3.5">
                      <img src={p.images?.[0]} alt="" className="h-8 w-8 object-cover rounded bg-slate-100" />
                      <span>{p.name}</span>
                    </td>
                    <td className="py-4">{p.sku}</td>
                    <td className="py-4">${p.price.toFixed(2)}</td>
                    <td className="py-4 font-bold">{p.stock}</td>
                    <td className="py-4">{p.category}</td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end space-x-1">
                        <button
                          onClick={() => openEditModal(p)}
                          className="p-2 hover:bg-royal-500/10 text-royal-500 rounded-lg"
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p._id)}
                          className="p-2 hover:bg-rose-500/10 text-rose-500 rounded-lg"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: ORDERS FULFILLMENT LIST */}
        {subTab === 'orders' && (
          <div className="p-6 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl overflow-x-auto animate-in fade-in duration-300">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase text-slate-400 font-bold">
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Client</th>
                  <th className="pb-3">Total Amount</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Fulfill Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                {ordersList.map(o => (
                  <tr key={o._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20">
                    <td className="py-4 font-bold">{o._id}</td>
                    <td className="py-4">
                      <p className="font-bold">{o.user?.name || 'Guest'}</p>
                      <span className="text-[10px] text-slate-400">{o.user?.email}</span>
                    </td>
                    <td className="py-4 font-bold">${o.totalPrice.toFixed(2)}</td>
                    <td className="py-4">{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td className="py-4">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        o.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <select
                        value={o.status}
                        onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                        className="py-1 px-2.5 text-[10px] font-bold border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 rounded-lg cursor-pointer"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* PRODUCT CREATION/EDIT MODAL SHEETS */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowProductModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-lg text-slate-400"
            >
              <X size={16} />
            </button>

            <h3 className="font-heading font-extrabold text-lg">
              {editProductMode ? "Modify Product Details" : "Create New Product Portfolio"}
            </h3>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-500">Product Name</label>
                  <input
                    type="text" required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500">Brand</label>
                  <input
                    type="text" required value={productForm.brand} onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500">Base Price ($)</label>
                  <input
                    type="number" required value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500">Discount Price ($ - Optional)</label>
                  <input
                    type="number" value={productForm.discountPrice} onChange={(e) => setProductForm({ ...productForm, discountPrice: e.target.value })}
                    className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500">Category</label>
                  <select
                    value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full pl-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none cursor-pointer"
                  >
                    <option value="Aura Tech">Aura Tech</option>
                    <option value="Couture Atelier">Couture Atelier</option>
                    <option value="Living Spaces">Living Spaces</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500">Stock Level</label>
                  <input
                    type="number" required value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-500">Cover Image URL</label>
                <input
                  type="text" value={productForm.images} onChange={(e) => setProductForm({ ...productForm, images: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-500">Description</label>
                <textarea
                  required rows="3" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full pl-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-royal-500 text-white rounded-xl font-bold uppercase tracking-wider"
              >
                {editProductMode ? "Update Ledger" : "Create Ledger"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
