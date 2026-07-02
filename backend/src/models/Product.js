import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  colors: [{ type: String }],
  sizes: [{ type: String }]
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number, default: 0 },
  category: { type: String, required: true }, // Simple category name (matches mock categories)
  brand: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
  sku: { type: String, required: true, unique: true },
  ratings: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  images: [{ type: String }], // Array of Cloudinary/image URLs
  variants: variantSchema,
  tags: [{ type: String }],
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;
