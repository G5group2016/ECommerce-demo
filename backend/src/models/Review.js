import mongoose from 'mongoose';

const reviewReplySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  comment: { type: String, required: true }
}, { timestamps: true });

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  images: [{ type: String }],
  helpfulVotes: { type: Number, default: 0 },
  replies: [reviewReplySchema]
}, { timestamps: true });

const Review = mongoose.model('Review', reviewSchema);
export default Review;
