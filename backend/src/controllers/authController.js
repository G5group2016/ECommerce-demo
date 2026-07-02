import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';
import { sendTokenResponse } from '../utils/generateToken.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide all details' });
  }

  try {
    if (checkConnection()) {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }

      const user = await User.create({ name, email, password });
      sendTokenResponse(user, 201, res);
    } else {
      // Mock DB register
      try {
        const user = mockDb.registerUser(name, email, password);
        sendTokenResponse(user, 201, res);
      } catch (err) {
        return res.status(400).json({ success: false, message: err.message });
      }
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password' });
  }

  try {
    let user;
    let isMatch = false;

    if (checkConnection()) {
      user = await User.findOne({ email });
      if (user) {
        isMatch = await user.matchPassword(password);
      }
    } else {
      const mockUser = mockDb.findUserByEmail(email);
      if (mockUser) {
        user = mockUser;
        isMatch = await bcrypt.compare(password, mockUser.password);
      }
    }

    if (!user || !isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  const { name, email, password } = req.body;

  try {
    let updatedUser;
    
    if (checkConnection()) {
      const user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      
      if (name) user.name = name;
      if (email) user.email = email;
      if (password) user.password = password;

      await user.save();
      updatedUser = {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        addresses: user.addresses,
        isVerified: user.isVerified
      };
    } else {
      // Mock DB
      const userIndex = mockDb.users.findIndex(u => u._id === req.user._id);
      if (userIndex === -1) return res.status(404).json({ success: false, message: 'User not found' });

      if (name) mockDb.users[userIndex].name = name;
      if (email) mockDb.users[userIndex].email = email;
      if (password) {
        const salt = bcrypt.genSaltSync(10);
        mockDb.users[userIndex].password = bcrypt.hashSync(password, salt);
      }
      
      const { password: _, ...safeUser } = mockDb.users[userIndex];
      updatedUser = safeUser;
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add shipping address
// @route   POST /api/auth/address
// @access  Private
export const addAddress = async (req, res, next) => {
  const { street, city, state, postalCode, country, isDefault } = req.body;

  try {
    let updatedAddresses;

    if (checkConnection()) {
      const user = await User.findById(req.user._id);
      if (isDefault) {
        user.addresses.forEach(addr => addr.isDefault = false);
      }
      user.addresses.push({ street, city, state, postalCode, country, isDefault });
      await user.save();
      updatedAddresses = user.addresses;
    } else {
      const userIndex = mockDb.users.findIndex(u => u._id === req.user._id);
      if (isDefault) {
        mockDb.users[userIndex].addresses.forEach(addr => addr.isDefault = false);
      }
      const newAddr = {
        _id: "addr_" + Math.random().toString(36).substr(2, 9),
        street, city, state, postalCode, country, isDefault: isDefault || false
      };
      mockDb.users[userIndex].addresses.push(newAddr);
      updatedAddresses = mockDb.users[userIndex].addresses;
    }

    res.status(200).json({
      success: true,
      message: 'Address added successfully',
      addresses: updatedAddresses
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete shipping address
// @route   DELETE /api/auth/address/:addressId
// @access  Private
export const deleteAddress = async (req, res, next) => {
  const addressId = req.params.addressId;

  try {
    let updatedAddresses;

    if (checkConnection()) {
      const user = await User.findById(req.user._id);
      user.addresses = user.addresses.filter(addr => addr._id.toString() !== addressId);
      await user.save();
      updatedAddresses = user.addresses;
    } else {
      const userIndex = mockDb.users.findIndex(u => u._id === req.user._id);
      mockDb.users[userIndex].addresses = mockDb.users[userIndex].addresses.filter(addr => addr._id !== addressId);
      updatedAddresses = mockDb.users[userIndex].addresses;
    }

    res.status(200).json({
      success: true,
      message: 'Address removed successfully',
      addresses: updatedAddresses
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mock OTP validation for email verification
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  
  if (otp === '123456') { // Mock constant OTP
    if (checkConnection()) {
      await User.findOneAndUpdate({ email }, { isVerified: true });
    } else {
      const user = mockDb.findUserByEmail(email);
      if (user) user.isVerified = true;
    }
    return res.status(200).json({ success: true, message: 'OTP verified successfully. Account active!' });
  }

  return res.status(400).json({ success: false, message: 'Invalid OTP code. Try "123456" for demo purposes.' });
};
