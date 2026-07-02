import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { User, MapPin, ShoppingBag, Eye, Trash2, ShieldAlert, CheckCircle } from 'lucide-react';
import { deleteAddress } from '../store/authSlice.js';
import Loader from '../components/Loader.jsx';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('orders'); // orders | addresses

  // Load orders history
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setOrdersLoading(true);
    // Fetch user orders (checks token, falls back to localstorage)
    const token = localStorage.getItem('aura_token');
    fetch('/api/orders/myorders', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setOrders(data.orders);
        }
        setOrdersLoading(false);
      })
      .catch(() => {
        // Fallback: Read client localdb mock
        try {
          const mockOrders = JSON.parse(localStorage.getItem('aura_orders')) || [];
          const userOrders = mockOrders.filter(o => o.user === user?._id);
          setOrders(userOrders);
        } catch (e) {}
        setOrdersLoading(false);
      });
  }, [isAuthenticated, user, navigate]);

  const handleDeleteAddress = (id) => {
    dispatch(deleteAddress(id))
      .unwrap()
      .then(() => {
        toast.success("Address removed");
      })
      .catch(() => {
        toast.error("Failed to delete address");
      });
  };

  if (!user) {
    return <Loader fullPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[70vh]">
      
      {/* User Header Profile */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 bg-gradient-to-tr from-royal-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-black text-white uppercase shadow-premium">
            {user.name?.[0]}
          </div>
          <div>
            <h1 className="text-xl font-heading font-extrabold tracking-tight">{user.name}</h1>
            <p className="text-xs text-slate-400 font-body">{user.email}</p>
            <span className="inline-flex items-center space-x-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase">
              <CheckCircle size={8} /> <span>Account Verified</span>
            </span>
          </div>
        </div>
        {user.role === 'admin' && (
          <button 
            onClick={() => navigate('/admin')}
            className="px-5 py-2.5 bg-royal-500 hover:bg-royal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            Access Admin Console
          </button>
        )}
      </div>

      {/* Tabs list */}
      <div className="flex space-x-4 border-b border-slate-100 dark:border-slate-800/50 pb-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-2 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'orders' ? 'text-royal-500 border-b-2 border-royal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          My Invoices ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          className={`pb-2 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'addresses' ? 'text-royal-500 border-b-2 border-royal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Addresses Directory ({user.addresses?.length || 0})
        </button>
      </div>

      {/* TABS CONTAINER */}
      <div>
        
        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {ordersLoading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900/10 border border-slate-150 rounded-2xl text-slate-400 text-xs">
                No purchases recorded yet. Explore our showrooms to purchase portfolios.
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order._id} className="p-5 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">Order ID: {order._id}</p>
                      <p className="text-[10px] text-slate-400">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                      <p className="text-xs font-semibold text-slate-500">Items: {order.orderItems?.map(i => `${i.name} (${i.quantity})`).join(', ')}</p>
                    </div>
                    
                    <div className="flex items-center space-x-6 self-end md:self-auto text-xs">
                      <div>
                        <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Total Paid</p>
                        <p className="font-extrabold text-slate-800 dark:text-white">${order.totalPrice.toFixed(2)}</p>
                      </div>
                      <div>
                        <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          order.status === 'Delivered' 
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ADDRESSES TAB */}
        {activeTab === 'addresses' && (
          <div className="space-y-4">
            {(!user.addresses || user.addresses.length === 0) ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900/10 border border-slate-150 rounded-2xl text-slate-400 text-xs">
                No shipping destinations stored in directory. Add one during checkout.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {user.addresses.map((addr) => (
                  <div 
                    key={addr._id} 
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 relative text-xs font-semibold space-y-1 shadow-sm"
                  >
                    {addr.isDefault && (
                      <span className="absolute top-4 right-4 text-[9px] uppercase tracking-wider font-bold text-royal-500 bg-royal-500/10 px-2 py-0.5 rounded-full">Default</span>
                    )}
                    <h3 className="font-bold text-sm text-slate-955 dark:text-white mb-2 flex items-center space-x-1">
                      <MapPin size={14} className="text-slate-400" />
                      <span>Address Card</span>
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400">{addr.street}</p>
                    <p className="text-slate-500 dark:text-slate-400">{addr.city}, {addr.state} {addr.postalCode}</p>
                    <p className="text-slate-400">{addr.country}</p>
                    
                    <button
                      onClick={() => handleDeleteAddress(addr._id)}
                      className="absolute bottom-4 right-4 text-slate-400 hover:text-rose-500 transition-colors p-2"
                      aria-label="Delete Address"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
