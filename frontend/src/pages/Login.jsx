import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, ArrowRight, Chrome, Facebook, AlertCircle } from 'lucide-react';
import { loginUser, clearAuthError } from '../store/authSlice.js';
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  // Redux state
  const { isAuthenticated, loading, error, user } = useSelector(state => state.auth);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const redirect = searchParams.get('redirect') || '';

  useEffect(() => {
    // Clear errors on mount
    dispatch(clearAuthError());
    if (isAuthenticated) {
      if (redirect) {
        navigate(`/${redirect}`);
      } else if (user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, navigate, redirect, user, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    dispatch(loginUser({ email, password }))
      .unwrap()
      .then((data) => {
        toast.success(`Welcome back, ${data.user.name}!`, { icon: '👑' });
      })
      .catch((err) => {
        toast.error(err || "Login failed. Verify credentials.");
      });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-heading font-extrabold tracking-tight">Access Your Account</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-body">Sign in to browse customized orders and speed up checkout.</p>
        </div>

        {/* Demo Credentials Alert Banner */}
        <div className="p-3 bg-royal-500/10 border border-royal-500/20 text-royal-500 rounded-2xl text-[10px] space-y-1">
          <p className="font-bold flex items-center space-x-1">💡 Demo Login Accounts</p>
          <p>• Customer: <b>user@luxury.com</b> / Password: <b>user123</b></p>
          <p>• Administrator: <b>admin@luxury.com</b> / Password: <b>admin123</b></p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/25 text-rose-500 rounded-xl text-xs flex items-center space-x-1.5 font-medium">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div className="space-y-1">
            <label htmlFor="email" className="text-slate-500">Email Address</label>
            <div className="relative flex items-center">
              <input
                id="email" type="email" placeholder="alex@mercer.com" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-royal-500"
              />
              <Mail size={14} className="absolute left-3.5 text-slate-400 dark:text-slate-500" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="text-slate-500">Password</label>
              <Link to="/forgot-password" className="text-[10px] text-royal-500 hover:underline">Forgot password?</Link>
            </div>
            <div className="relative flex items-center">
              <input
                id="password" type="password" placeholder="••••••••" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-royal-500"
              />
              <Lock size={14} className="absolute left-3.5 text-slate-400 dark:text-slate-500" />
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox" id="remember"
              checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded text-royal-500 focus:ring-royal-500"
            />
            <label htmlFor="remember" className="text-slate-500 select-none cursor-pointer">Remember my credentials</label>
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-xl font-bold uppercase tracking-wider shadow-premium hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            {!loading && <ArrowRight size={14} />}
          </button>
        </form>

        {/* Social logins */}
        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-center text-[10px] uppercase tracking-wider text-slate-400 font-bold">Or connect with</p>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => toast.success("Google Authentication Redirect Mockup")}
              className="flex items-center justify-center space-x-2 py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl font-bold transition-colors"
            >
              <Chrome size={12} className="text-royal-500" />
              <span>Google</span>
            </button>
            <button 
              onClick={() => toast.success("Facebook Authentication Redirect Mockup")}
              className="flex items-center justify-center space-x-2 py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl font-bold transition-colors"
            >
              <Facebook size={12} className="text-blue-600" />
              <span>Facebook</span>
            </button>
          </div>
        </div>

        {/* Register link */}
        <p className="text-center text-xs text-slate-400 font-body">
          Don't have an account?{' '}
          <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-royal-500 font-bold hover:underline">
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
}
