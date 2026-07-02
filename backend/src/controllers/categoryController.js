import Category from '../models/Category.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
export const getCategories = async (req, res, next) => {
  try {
    const list = checkConnection() ? await Category.find() : mockDb.categories;
    res.status(200).json({ success: true, count: list.length, categories: list });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a category (Admin only)
// @route   POST /api/categories
// @access  Private/Admin
export const createCategory = async (req, res, next) => {
  const { name, image, description, subcategories, isFeatured } = req.body;

  if (!name) {
    return res.status(400).json({ success: false, message: 'Please provide category name' });
  }

  try {
    let category;
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    if (checkConnection()) {
      const exists = await Category.findOne({ name });
      if (exists) return res.status(400).json({ success: false, message: 'Category already exists' });

      category = await Category.create({ name, slug, image, description, subcategories, isFeatured });
    } else {
      const exists = mockDb.categories.find(c => c.name.toLowerCase() === name.toLowerCase());
      if (exists) return res.status(400).json({ success: false, message: 'Category already exists' });

      category = { _id: "cat_" + Math.random().toString(36).substr(2, 9), name, slug, image, description, subcategories: subcategories || [], isFeatured: isFeatured || false };
      mockDb.categories.push(category);
    }

    res.status(201).json({ success: true, message: 'Category created successfully', category });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a category (Admin only)
// @route   DELETE /api/categories/:id
// @access  Private/Admin
export const deleteCategory = async (req, res, next) => {
  const { id } = req.params;

  try {
    let success = false;

    if (checkConnection()) {
      const deleted = await Category.findByIdAndDelete(id);
      success = !!deleted;
    } else {
      const index = mockDb.categories.findIndex(c => c._id === id || c.slug === id);
      if (index !== -1) {
        mockDb.categories.splice(index, 1);
        success = true;
      }
    }

    if (!success) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    res.status(200).json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
};
