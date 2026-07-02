import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res, next) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ success: false, message: 'No items in order' });
  }

  try {
    let order;

    if (checkConnection()) {
      order = await Order.create({
        user: req.user._id,
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        isPaid: paymentMethod !== 'COD',
        paidAt: paymentMethod !== 'COD' ? new Date() : null,
        trackingCode: "TRK-" + Math.floor(10000000 + Math.random() * 90000000),
      });

      // Update product stock counts
      for (const item of orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity }
        });
      }
    } else {
      // Mock DB
      order = mockDb.createOrder(req.user._id, {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res, next) => {
  const { id } = req.params;

  try {
    let order;

    if (checkConnection()) {
      order = await Order.findById(id).populate('user', 'name email');
    } else {
      order = mockDb.orders.find(o => o._id === id);
      if (order) {
        // Mock populate user
        const userObj = mockDb.findUserById(order.user);
        order = { ...order, user: { name: userObj?.name || 'Customer', email: userObj?.email || '' } };
      }
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Access check: User must be owner or admin
    if (order.user._id !== req.user._id && req.user.role !== 'admin' && order.user !== req.user._id) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user's orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res, next) => {
  try {
    let ordersList;

    if (checkConnection()) {
      ordersList = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    } else {
      ordersList = mockDb.orders.filter(o => o.user === req.user._id).sort((a, b) => b.createdAt - a.createdAt);
    }

    res.status(200).json({ success: true, count: ordersList.length, orders: ordersList });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
export const getAllOrders = async (req, res, next) => {
  try {
    let ordersList;

    if (checkConnection()) {
      ordersList = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    } else {
      ordersList = mockDb.orders.map(o => {
        const u = mockDb.findUserById(o.user);
        return { ...o, user: { _id: o.user, name: u?.name || 'Customer', email: u?.email || '' } };
      }).sort((a, b) => b.createdAt - a.createdAt);
    }

    res.status(200).json({ success: true, count: ordersList.length, orders: ordersList });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body; // e.g. Pending, Confirmed, Packed, Shipped, Delivered, Cancelled

  if (!status) {
    return res.status(400).json({ success: false, message: 'Please provide status' });
  }

  try {
    let order;

    if (checkConnection()) {
      order = await Order.findById(id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.status = status;
      if (status === 'Delivered') {
        order.isDelivered = true;
        order.deliveredAt = new Date();
      }
      await order.save();
    } else {
      const idx = mockDb.orders.findIndex(o => o._id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Order not found' });

      mockDb.orders[idx].status = status;
      if (status === 'Delivered') {
        mockDb.orders[idx].isDelivered = true;
        mockDb.orders[idx].deliveredAt = new Date();
      }
      order = mockDb.orders[idx];
    }

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status} successfully`,
      order
    });
  } catch (error) {
    next(error);
  }
};
