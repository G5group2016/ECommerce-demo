import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true, index: true },
  discountType: { type: String, required: true, enum: ['percentage', 'flat'], default: 'percentage' },
  discountAmount: { type: Number, required: true }, // e.g. 15 for 15% or 50 for $50
  minPurchase: { type: Number, default: 0 },
  expiryDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  usageLimit: { type: Number, default: null }, // Null means unlimited
  usageCount: { type: Number, default: 0 }
}, { timestamps: true });

const Coupon = mongoose.model('Coupon', couponSchema);
export default Coupon;
