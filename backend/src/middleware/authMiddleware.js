import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { checkConnection } from '../config/db.js';
import { mockDb } from '../models/mockDb.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route, token missing' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key');
    let user;

    if (checkConnection()) {
      user = await User.findById(decoded.id).select('-password');
    } else {
      const mockUser = mockDb.findUserById(decoded.id);
      if (mockUser) {
        const { password, ...safeUser } = mockUser;
        user = safeUser;
      }
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found with this token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token signature invalid or expired' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role (${req.user?.role || 'none'}) is not authorized to access this resource`
      });
    }
    next();
  };
};
