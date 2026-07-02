import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true, index: true },
  image: { type: String },
  isFeatured: { type: Boolean, default: false },
  subcategories: [{ type: String }],
  description: { type: String }
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);
export default Category;
