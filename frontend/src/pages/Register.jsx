import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { User, Mail, Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { registerUser, verifyEmailOtp, clearAuthError } from '../store/authSlice.js';
import toast from 'react-hot-toast';

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const { isAuthenticated, loading, error, user } = useSelector(state => state.auth);
  const redirect = searchParams.get('redirect') || '';

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // OTP Verification state
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);

  useEffect(() => {
    dispatch(clearAuthError());
    if (isAuthenticated && !showOtpScreen) {
      if (user?.isVerified) {
        navigate(redirect ? `/${redirect}` : '/dashboard');
      } else {
        setShowOtpScreen(true);
      }
    }
  }, [isAuthenticated, navigate, redirect, user, showOtpScreen, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    dispatch(registerUser({ name, email, password }))
      .unwrap()
      .then(() => {
        toast.success("Account created! Verification code sent.");
        setShowOtpScreen(true);
      })
      .catch((err) => {
        toast.error(err || "Failed to create account");
      });
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otpCode.length < 6) return;

    setOtpLoading(true);
    dispatch(verifyEmailOtp({ email, otp: otpCode }))
      .unwrap()
      .then(() => {
        toast.success("Verification successful! Welcome to AURA.", { icon: '👑' });
        setOtpLoading(false);
        navigate(redirect ? `/${redirect}` : '/dashboard');
      })
      .catch((err) => {
        setOtpLoading(false);
        toast.error(err || "Invalid verification code. Try '123456'");
      });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      
      {!showOtpScreen ? (
        // Registration Form
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-6 animate-in fade-in duration-300">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-heading font-extrabold tracking-tight">Create Your Account</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-body">Access elite catalogs, track shipments, and receive editorial updates.</p>
          </div>

          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/25 text-rose-500 rounded-xl text-xs flex items-center space-x-1.5 font-medium">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            <div className="space-y-1">
              <label htmlFor="name" className="text-slate-500">Full Name</label>
              <div className="relative flex items-center">
                <input
                  id="name" type="text" placeholder="Alex Mercer" required
                  value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                />
                <User size={14} className="absolute left-3.5 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="text-slate-500">Email Address</label>
              <div className="relative flex items-center">
                <input
                  id="email" type="email" placeholder="alex@mercer.com" required
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                />
                <Mail size={14} className="absolute left-3.5 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className="text-slate-500">Password</label>
              <div className="relative flex items-center">
                <input
                  id="password" type="password" placeholder="••••••••" required
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                />
                <Lock size={14} className="absolute left-3.5 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-xl font-bold uppercase tracking-wider shadow-premium hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Processing...' : 'Register'}</span>
              {!loading && <ArrowRight size={14} />}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 font-body">
            Already have an account?{' '}
            <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-royal-500 font-bold hover:underline">
              Sign In
            </Link>
          </p>

        </div>
      ) : (
        // OTP Validation Screen
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-6 animate-in zoom-in-95 duration-300">
          
          <div className="text-center space-y-2">
            <div className="h-12 w-12 bg-royal-500/10 text-royal-500 rounded-full flex items-center justify-center mx-auto border border-royal-500/20 mb-2">
              <ShieldCheck size={24} />
            </div>
            <h2 className="text-xl font-heading font-extrabold tracking-tight">Verify Your Email</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-body">
              We have dispatched a six-digit verification code to <b>{email}</b>.
            </p>
          </div>

          <div className="p-3 bg-royal-500/10 border border-royal-500/20 text-royal-500 rounded-2xl text-[10px] text-center font-bold">
            💡 DEMO CODE: Enter "123456" to authorize instantly.
          </div>

          <form onSubmit={handleOtpSubmit} className="space-y-4 text-xs font-semibold text-center">
            <div className="space-y-2">
              <input
                type="text" maxLength="6" placeholder="******" required
                value={otpCode} onChange={(e) => setOtpCode(e.target.value)}
                className="w-40 text-center tracking-[0.6em] text-lg font-bold py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
              />
            </div>

            <button
              type="submit" disabled={otpLoading || otpCode.length < 6}
              className="w-full py-3 bg-slate-900 dark:bg-royal-500 hover:bg-slate-800 text-white rounded-xl font-bold uppercase tracking-wider transition-all disabled:opacity-50"
            >
              {otpLoading ? 'Verifying...' : 'Authorize Signature'}
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
