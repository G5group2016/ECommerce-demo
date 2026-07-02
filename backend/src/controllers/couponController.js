import Coupon from '../models/Coupon.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';

// @desc    Validate a promo code
// @route   POST /api/coupons/validate
// @access  Private
export const validateCoupon = async (req, res, next) => {
  const { code, cartAmount } = req.body;

  if (!code) {
    return res.status(400).json({ success: false, message: 'Please provide coupon code' });
  }

  try {
    let coupon;

    if (checkConnection()) {
      coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    } else {
      coupon = mockDb.coupons.find(c => c.code === code.toUpperCase() && c.isActive);
    }

    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Invalid promo code or expired' });
    }

    // Expiry check
    if (new Date(coupon.expiryDate) < new Date()) {
      return res.status(400).json({ success: false, message: 'This coupon has expired' });
    }

    // Minimum Purchase check
    if (cartAmount && cartAmount < coupon.minPurchase) {
      return res.status(400).json({
        success: false,
        message: `Minimum purchase of $${coupon.minPurchase} is required to apply this coupon`
      });
    }

    // Limit check
    if (coupon.usageLimit !== null && coupon.usageCount >= coupon.usageLimit) {
      return res.status(400).json({ success: false, message: 'This coupon has reached its usage limit' });
    }

    res.status(200).json({
      success: true,
      message: 'Coupon code applied successfully',
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountAmount: coupon.discountAmount
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all coupons (Admin only)
// @route   GET /api/coupons
// @access  Private/Admin
export const getCoupons = async (req, res, next) => {
  try {
    const list = checkConnection() ? await Coupon.find().sort({ createdAt: -1 }) : mockDb.coupons;
    res.status(200).json({ success: true, coupons: list });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a coupon (Admin only)
// @route   POST /api/coupons
// @access  Private/Admin
export const createCoupon = async (req, res, next) => {
  const { code, discountType, discountAmount, minPurchase, expiryDate, usageLimit } = req.body;

  try {
    let coupon;

    if (checkConnection()) {
      coupon = await Coupon.create({
        code: code.toUpperCase(),
        discountType,
        discountAmount,
        minPurchase,
        expiryDate,
        usageLimit
      });
    } else {
      coupon = {
        _id: "cpn_" + Math.random().toString(36).substr(2, 9),
        code: code.toUpperCase(),
        discountType,
        discountAmount,
        minPurchase: minPurchase || 0,
        expiryDate: new Date(expiryDate),
        isActive: true,
        usageLimit: usageLimit || null,
        usageCount: 0
      };
      mockDb.coupons.push(coupon);
    }

    res.status(201).json({ success: true, message: 'Coupon created successfully', coupon });
  } catch (error) {
    next(error);
  }
};
