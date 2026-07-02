import Product from '../models/Product.js';
import Review from '../models/Review.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';

// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res, next) => {
  const { category, brand, search, minPrice, maxPrice, rating, color, size, sort, limit, page } = req.query;

  try {
    let productsList;
    let total = 0;

    if (checkConnection()) {
      const query = {};

      if (category && category !== 'All') query.category = category;
      if (brand) query.brand = brand;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { brand: { $regex: search, $options: 'i' } }
        ];
      }
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseFloat(minPrice);
        if (maxPrice) query.price.$lte = parseFloat(maxPrice);
      }
      if (rating) {
        query.ratings = { $gte: parseFloat(rating) };
      }
      if (color) {
        query['variants.colors'] = color;
      }
      if (size) {
        query['variants.sizes'] = size;
      }

      total = await Product.countDocuments(query);

      let selectQuery = Product.find(query);

      // Sorting
      if (sort === 'price-low') selectQuery = selectQuery.sort({ price: 1 });
      else if (sort === 'price-high') selectQuery = selectQuery.sort({ price: -1 });
      else if (sort === 'rating') selectQuery = selectQuery.sort({ ratings: -1 });
      else if (sort === 'newest') selectQuery = selectQuery.sort({ createdAt: -1 });
      else selectQuery = selectQuery.sort({ createdAt: -1 });

      // Pagination
      const limitVal = parseInt(limit) || 12;
      const pageVal = parseInt(page) || 1;
      const skip = (pageVal - 1) * limitVal;
      selectQuery = selectQuery.skip(skip).limit(limitVal);

      productsList = await selectQuery;
    } else {
      // Mock DB
      const allFiltered = mockDb.getProducts({ category, brand, search, minPrice, maxPrice, rating, color, size, sort });
      total = allFiltered.length;
      
      const limitVal = parseInt(limit) || 12;
      const pageVal = parseInt(page) || 1;
      const skip = (pageVal - 1) * limitVal;
      productsList = allFiltered.slice(skip, skip + limitVal);
    }

    res.status(200).json({
      success: true,
      count: productsList.length,
      total,
      products: productsList
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID or Slug
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res, next) => {
  const { id } = req.params;

  try {
    let product;
    let reviews = [];

    if (checkConnection()) {
      // Try by ID first, then slug
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(id);
      } else {
        product = await Product.findOne({ slug: id });
      }
      
      if (product) {
        reviews = await Review.find({ product: product._id });
      }
    } else {
      // Mock DB
      product = mockDb.getProductById(id) || mockDb.products.find(p => p.slug === id);
      if (product) {
        reviews = mockDb.getProductReviews(product._id);
      }
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      product,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res, next) => {
  try {
    let product;
    const sku = req.body.sku || "SKU-" + Math.floor(100000 + Math.random() * 900000);
    const bodyData = { ...req.body, sku };

    if (checkConnection()) {
      if (!bodyData.slug && bodyData.name) {
        bodyData.slug = bodyData.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
      }
      product = await Product.create(bodyData);
    } else {
      product = mockDb.createProduct(bodyData);
    }

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res, next) => {
  const { id } = req.params;

  try {
    let product;

    if (checkConnection()) {
      product = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    } else {
      product = mockDb.updateProduct(id, req.body);
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res, next) => {
  const { id } = req.params;

  try {
    let success = false;

    if (checkConnection()) {
      const resVal = await Product.findByIdAndDelete(id);
      success = !!resVal;
    } else {
      success = mockDb.deleteProduct(id);
    }

    if (!success) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a product review
// @route   POST /api/products/:id/reviews
// @access  Private
export const addProductReview = async (req, res, next) => {
  const { id } = req.params;
  const { rating, comment } = req.body;

  if (!rating || !comment) {
    return res.status(400).json({ success: false, message: 'Please provide rating and comment' });
  }

  try {
    let review;
    let avgRating = 0;
    let reviewsCount = 0;

    if (checkConnection()) {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      // Check if user already reviewed
      const alreadyReviewed = await Review.findOne({ user: req.user._id, product: id });
      if (alreadyReviewed) {
        return res.status(400).json({ success: false, message: 'Product already reviewed by you' });
      }

      review = await Review.create({
        user: req.user._id,
        name: req.user.name,
        product: id,
        rating: Number(rating),
        comment
      });

      const allReviews = await Review.find({ product: id });
      reviewsCount = allReviews.length;
      avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / reviewsCount;

      product.ratings = Number(avgRating.toFixed(1));
      product.numReviews = reviewsCount;
      await product.save();
    } else {
      // Mock DB
      const product = mockDb.getProductById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      const allReviews = mockDb.getProductReviews(id);
      const alreadyReviewed = allReviews.find(r => r.user === req.user._id);
      if (alreadyReviewed) {
        return res.status(400).json({ success: false, message: 'Product already reviewed by you' });
      }

      review = mockDb.addReview(req.user._id, req.user.name, id, { rating: Number(rating), comment });
      avgRating = product.ratings;
      reviewsCount = product.numReviews;
    }

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dynamic product metadata for filters sidebar (min/max price, sizes, colors, brands)
// @route   GET /api/products/filters/meta
// @access  Public
export const getFiltersMeta = async (req, res, next) => {
  try {
    let brands = [];
    let colors = new Set();
    let sizes = new Set();
    let minPrice = Infinity;
    let maxPrice = 0;

    const list = checkConnection() ? await Product.find() : mockDb.products;

    list.forEach(p => {
      if (p.brand) brands.push(p.brand);
      if (p.price < minPrice) minPrice = p.price;
      if (p.price > maxPrice) maxPrice = p.price;

      if (p.variants) {
        if (p.variants.colors) p.variants.colors.forEach(c => colors.add(c));
        if (p.variants.sizes) p.variants.sizes.forEach(s => sizes.add(s));
      }
    });

    // Deduplicate brands
    brands = [...new Set(brands)];

    res.status(200).json({
      success: true,
      brands,
      colors: [...colors],
      sizes: [...sizes],
      minPrice: minPrice === Infinity ? 0 : minPrice,
      maxPrice
    });
  } catch (error) {
    next(error);
  }
};
