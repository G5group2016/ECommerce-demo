import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle, CreditCard, MapPin, ShoppingBag, Truck, ArrowLeft, Download, ShieldCheck } from 'lucide-react';
import { submitOrder, resetCart } from '../store/cartSlice.js';
import { addAddress } from '../store/authSlice.js';
import Loader from '../components/Loader.jsx';
import toast from 'react-hot-toast';

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { cartItems, itemsPrice, shippingPrice, taxPrice, discountAmount, totalPrice, orderSuccess, loading } = useSelector(state => state.cart);

  // Wizard step: 'address' | 'payment' | 'success'
  const [step, setStep] = useState('address');

  // Address Selection
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [newAddress, setNewAddress] = useState({
    street: '', city: '', state: '', postalCode: '', country: 'United States', isDefault: false
  });
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Payment Form Details
  const [paymentMethod, setPaymentMethod] = useState('Stripe');
  const [cardDetails, setCardDetails] = useState({
    number: '', expiry: '', cvc: '', name: ''
  });

  // Redirect if not authenticated or cart is empty (unless success step reached)
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please login to finalize checkout");
      navigate('/login?redirect=checkout');
    } else if (cartItems.length === 0 && !orderSuccess) {
      navigate('/shop');
    }
  }, [isAuthenticated, cartItems, orderSuccess, navigate]);

  // Set default address choice
  useEffect(() => {
    if (user?.addresses?.length > 0) {
      const def = user.addresses.find(a => a.isDefault) || user.addresses[0];
      setSelectedAddressId(def._id);
    }
  }, [user]);

  const handleAddAddressSubmit = (e) => {
    e.preventDefault();
    dispatch(addAddress(newAddress))
      .unwrap()
      .then((addresses) => {
        toast.success("Address added successfully!");
        setNewAddress({ street: '', city: '', state: '', postalCode: '', country: 'United States', isDefault: false });
        setShowAddressForm(false);
        const added = addresses[addresses.length - 1];
        if (added) setSelectedAddressId(added._id);
      })
      .catch(() => {
        toast.error("Failed to add address");
      });
  };

  const handleAddressSelectNext = () => {
    if (!selectedAddressId) {
      toast.error("Please select or add a shipping address");
      return;
    }
    setStep('payment');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (paymentMethod === 'Stripe') {
      if (cardDetails.number.length < 16 || cardDetails.expiry.length < 4 || cardDetails.cvc.length < 3) {
        toast.error("Please fill in valid card details for demo payment");
        return;
      }
    }

    const addrObj = user.addresses.find(a => a._id === selectedAddressId);
    if (!addrObj) return;

    const orderData = {
      orderItems: cartItems.map(item => ({
        product: item.product,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
        color: item.color,
        size: item.size
      })),
      shippingAddress: {
        street: addrObj.street,
        city: addrObj.city,
        state: addrObj.state,
        postalCode: addrObj.postalCode,
        country: addrObj.country
      },
      paymentMethod,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice
    };

    dispatch(submitOrder(orderData))
      .unwrap()
      .then(() => {
        toast.success("Payment authorized successfully! Order created.", { icon: '👑' });
        setStep('success');
      })
      .catch((err) => {
        toast.error(err || "Fulfillment checkout failure");
      });
  };

  if (loading) {
    return <Loader fullPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[70vh]">
      
      {/* Wizard Header Progress Bar */}
      {step !== 'success' && (
        <div className="flex justify-between items-center max-w-lg mx-auto py-4">
          <div className="flex items-center space-x-2.5">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${step === 'address' ? 'bg-royal-500 text-white' : 'bg-emerald-500 text-white'}`}>
              {step === 'payment' ? <CheckCircle size={14} /> : '1'}
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${step === 'address' ? 'text-royal-500' : 'text-slate-500'}`}>Shipping</span>
          </div>
          <div className="flex-grow mx-4 h-0.5 bg-slate-200 dark:bg-slate-800" />
          <div className="flex items-center space-x-2.5">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${step === 'payment' ? 'bg-royal-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
              2
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${step === 'payment' ? 'text-royal-500' : 'text-slate-400'}`}>Payment</span>
          </div>
        </div>
      )}

      {/* 1. SHIPPING ADDRESS STEP */}
      {step === 'address' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-heading font-extrabold tracking-tight flex items-center space-x-2">
              <MapPin size={20} className="text-royal-500" />
              <span>Select Shipping Address</span>
            </h2>

            {/* Address Cards List */}
            {user?.addresses && user.addresses.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <button
                    key={addr._id}
                    onClick={() => setSelectedAddressId(addr._id)}
                    className={`text-left p-4 rounded-2xl border transition-all text-xs font-medium space-y-1 relative ${selectedAddressId === addr._id ? 'border-royal-500 bg-royal-500/5 shadow-premium' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 text-[9px] uppercase tracking-wider font-bold text-royal-500 bg-royal-500/10 px-2 py-0.5 rounded-full">Default</span>
                    )}
                    <p className="font-bold text-sm text-slate-850 dark:text-slate-100">{user.name}</p>
                    <p className="text-slate-500 dark:text-slate-400">{addr.street}</p>
                    <p className="text-slate-500 dark:text-slate-400">{addr.city}, {addr.state} {addr.postalCode}</p>
                    <p className="text-slate-400">{addr.country}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No addresses saved. Please input a shipping address card below.</p>
            )}

            {/* Toggle Add Address Form */}
            {!showAddressForm ? (
              <button 
                onClick={() => setShowAddressForm(true)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold"
              >
                + Add New Address
              </button>
            ) : (
              <form onSubmit={handleAddAddressSubmit} className="p-5 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-4 bg-white dark:bg-slate-900/10">
                <h3 className="text-xs uppercase font-bold tracking-wider">New Shipping Location</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <input 
                      type="text" placeholder="Street Address" required
                      value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      className="w-full pl-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" placeholder="City" required
                      value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="w-full pl-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" placeholder="State / Province" required
                      value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="w-full pl-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" placeholder="Postal / ZIP Code" required
                      value={newAddress.postalCode} onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                      className="w-full pl-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input 
                      type="checkbox" id="isDefault"
                      checked={newAddress.isDefault} onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                      className="rounded"
                    />
                    <label htmlFor="isDefault" className="text-xs text-slate-500 font-bold">Set as Default address</label>
                  </div>
                </div>
                <div className="flex space-x-3 pt-2">
                  <button type="submit" className="px-4 py-2 bg-royal-500 text-white rounded-xl text-xs font-bold">Save Address</button>
                  <button type="button" onClick={() => setShowAddressForm(false)} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold">Cancel</button>
                </div>
              </form>
            )}

            {/* Next buttons */}
            <div className="pt-4 flex justify-between border-t border-slate-100 dark:border-slate-800">
              <Link to="/cart" className="flex items-center space-x-1.5 text-xs text-slate-400 font-bold hover:text-slate-600">
                <ArrowLeft size={14} /> <span>Modify Cart</span>
              </Link>
              <button 
                onClick={handleAddressSelectNext}
                className="px-6 py-3 bg-slate-900 dark:bg-royal-500 hover:bg-slate-800 dark:hover:bg-royal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Proceed to Payment
              </button>
            </div>

          </div>

          {/* Sidebar Cart Preview */}
          <div className="lg:col-span-1 p-6 bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl space-y-4 shadow-premium">
            <h3 className="text-xs uppercase font-bold tracking-wider flex items-center space-x-1.5">
              <ShoppingBag size={14} />
              <span>Acquisition Items ({cartItems.length})</span>
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between py-2 text-xs">
                  <div className="truncate pr-4">
                    <p className="font-bold truncate">{item.name}</p>
                    <span className="text-[10px] text-slate-400">Qty: {item.quantity} ({item.color} / {item.size})</span>
                  </div>
                  <span className="font-bold text-slate-800 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 2. PAYMENT STEP */}
      {step === 'payment' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-xl font-heading font-extrabold tracking-tight flex items-center space-x-2">
            <CreditCard size={20} className="text-royal-500" />
            <span>Secure Authorization Gateway</span>
          </h2>

          <form onSubmit={handlePaymentSubmit} className="p-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-6">
            {/* Options Toggle */}
            <div className="flex gap-4 p-1.5 bg-slate-100 dark:bg-slate-900/60 rounded-xl">
              <button
                type="button" onClick={() => setPaymentMethod('Stripe')}
                className={`flex-grow py-3 rounded-lg text-xs font-bold transition-all ${paymentMethod === 'Stripe' ? 'bg-white dark:bg-slate-800 text-royal-500 shadow-sm' : 'text-slate-400'}`}
              >
                Credit Card (Stripe / Razorpay)
              </button>
              <button
                type="button" onClick={() => setPaymentMethod('COD')}
                className={`flex-grow py-3 rounded-lg text-xs font-bold transition-all ${paymentMethod === 'COD' ? 'bg-white dark:bg-slate-800 text-royal-500 shadow-sm' : 'text-slate-400'}`}
              >
                Cash on Delivery (COD)
              </button>
            </div>

            {/* Credit Card inputs */}
            {paymentMethod === 'Stripe' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Cardholder Name</label>
                  <input
                    type="text" placeholder="Alex Mercer" required
                    value={cardDetails.name} onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                    className="w-full pl-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Card Number</label>
                  <input
                    type="text" placeholder="4111 2222 3333 4444" maxLength="16" required
                    value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                    className="w-full pl-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Expiry Date</label>
                    <input
                      type="text" placeholder="12/29" maxLength="5" required
                      value={cardDetails.expiry} onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                      className="w-full pl-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">CVC / CVV</label>
                    <input
                      type="password" placeholder="***" maxLength="3" required
                      value={cardDetails.cvc} onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                      className="w-full pl-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'COD' && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl text-xs space-y-1 animate-in fade-in duration-300">
                <p className="font-bold">Cash on Delivery Confirmation</p>
                <p className="text-[10px] text-slate-400">Your order status will be marked as "Pending" and you'll pay the premium courier in cash on delivery.</p>
              </div>
            )}

            {/* Total invoice block */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 text-xs flex justify-between items-center font-bold">
              <span className="text-slate-400">Total Authorization Amount:</span>
              <span className="text-base text-royal-500">${totalPrice.toFixed(2)}</span>
            </div>

            {/* Actions panel */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
              <button 
                type="button" onClick={() => setStep('address')}
                className="flex items-center space-x-1.5 text-xs text-slate-400 font-bold hover:text-slate-600"
              >
                <ArrowLeft size={14} /> <span>Modify Address</span>
              </button>
              <button 
                type="submit"
                className="px-8 py-3.5 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-premium hover:scale-105 active:scale-95 transition-all"
              >
                Pay & Place Order
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. ORDER SUCCESS STEP */}
      {step === 'success' && orderSuccess && (
        <div className="max-w-xl mx-auto text-center space-y-6 py-12 animate-in zoom-in-95 duration-500">
          <div className="h-20 w-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
            <ShieldCheck size={44} />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-royal-500 uppercase">ACQUISITION AUTHORIZED</span>
            <h1 className="text-3xl font-heading font-black">Thank You For Your Order</h1>
            <p className="text-xs text-slate-400">Your order has been logged into the Maison's ledger. Our logistics team will process it immediately.</p>
          </div>

          {/* Invoice Summary Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 text-left text-xs space-y-4 shadow-premium">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100">Order ID: {orderSuccess._id}</p>
                <p className="text-[10px] text-slate-400">Code: {orderSuccess.trackingCode}</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase">{orderSuccess.status}</span>
            </div>

            <div className="space-y-1 text-slate-500 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Items Total</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${orderSuccess.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Luxury Tax (8%)</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${orderSuccess.taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Courier</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{orderSuccess.shippingPrice === 0 ? 'FREE' : `$${orderSuccess.shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-250/50">
                <span>Total Paid</span>
                <span>${orderSuccess.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => {
                dispatch(resetCart());
                navigate('/dashboard');
              }}
              className="px-6 py-3.5 bg-slate-900 dark:bg-royal-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Go to Dashboard
            </button>
            <button
              onClick={() => {
                dispatch(resetCart());
                navigate('/shop');
              }}
              className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Continue Shopping
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
