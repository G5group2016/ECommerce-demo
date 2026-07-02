import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';

// @desc    Get Admin Dashboard Stats & Chart Data
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getAdminStats = async (req, res, next) => {
  try {
    let totalRevenue = 0;
    let totalOrders = 0;
    let totalProducts = 0;
    let totalUsers = 0;
    let recentOrders = [];
    let stockWarnings = [];
    let salesTrend = [];
    let categorySales = [];

    if (checkConnection()) {
      // 1. Core counters
      totalOrders = await Order.countDocuments();
      totalProducts = await Product.countDocuments();
      totalUsers = await User.countDocuments({ role: 'user' });

      // Revenue sum (only count paid orders)
      const paidOrders = await Order.find({ isPaid: true });
      totalRevenue = paidOrders.reduce((sum, order) => sum + order.totalPrice, 0);

      // 2. Recent orders
      recentOrders = await Order.find()
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(5);

      // 3. Stock warning alerts
      stockWarnings = await Product.find({ stock: { $lt: 10 } });

      // 4. Sales Trends (Monthly mockup / aggregation)
      // For simplicity in client demo, we pre-compile a rolling trend + add actual orders
      const salesMap = {
        Jan: 12000, Feb: 15000, Mar: 14000, Apr: 18000, May: 22000, Jun: 25000
      };
      
      paidOrders.forEach(o => {
        const month = o.createdAt.toLocaleString('default', { month: 'short' });
        if (salesMap[month] !== undefined) {
          salesMap[month] += o.totalPrice;
        } else {
          salesMap[month] = o.totalPrice;
        }
      });

      salesTrend = Object.keys(salesMap).map(key => ({
        name: key,
        sales: parseFloat(salesMap[key].toFixed(2))
      }));

      // 5. Category breakdown
      const categoriesCount = {};
      const allProds = await Product.find();
      allProds.forEach(p => {
        categoriesCount[p.category] = (categoriesCount[p.category] || 0) + 1;
      });

      categorySales = Object.keys(categoriesCount).map(cat => ({
        name: cat,
        value: categoriesCount[cat]
      }));

    } else {
      // Mock DB Mode
      totalOrders = mockDb.orders.length;
      totalProducts = mockDb.products.length;
      totalUsers = mockDb.users.filter(u => u.role === 'user').length;

      const paidOrders = mockDb.orders.filter(o => o.isPaid);
      totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);

      recentOrders = mockDb.orders.map(o => {
        const u = mockDb.findUserById(o.user);
        return {
          ...o,
          user: { name: u?.name || 'Customer', email: u?.email || '' }
        };
      }).slice(0, 5);

      stockWarnings = mockDb.products.filter(p => p.stock < 10);

      // Compile trend
      const salesMap = { Jan: 15000, Feb: 18500, Mar: 16000, Apr: 21000, May: 24900, Jun: 29000 };
      paidOrders.forEach(o => {
        const month = o.createdAt.toLocaleString('default', { month: 'short' });
        if (salesMap[month] !== undefined) {
          salesMap[month] += o.totalPrice;
        }
      });

      salesTrend = Object.keys(salesMap).map(k => ({
        name: k,
        sales: parseFloat(salesMap[k].toFixed(2))
      }));

      // Category counts
      const counts = {};
      mockDb.products.forEach(p => {
        counts[p.category] = (counts[p.category] || 0) + 1;
      });

      categorySales = Object.keys(counts).map(cat => ({
        name: cat,
        value: counts[cat]
      }));
    }

    res.status(200).json({
      success: true,
      stats: {
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        totalOrders,
        totalProducts,
        totalUsers
      },
      recentOrders,
      stockWarnings,
      salesTrend,
      categorySales
    });
  } catch (error) {
    next(error);
  }
};
