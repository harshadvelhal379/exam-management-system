import jwt from 'jsonwebtoken';
import { createError } from './error.js';

export const verifyToken = (req, res, next) => {
  const token = req.cookies.access;

  if (!token) {
    return next(createError(401, 'Not authenticated'));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return next(createError(403, 'Token is not valid'));
    }
    req.user = user;
    next();
  });
};

export const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
        console.log("JWT USER:", req.user);

    if (req.user?.isAdmin) {
      next();
    } else {
      return next(createError(403, 'Forbidden: Admin access only'));
    }
  });
};

export const verifySelfOrAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.isAdmin || req.user.id == req.params.id) {
      next();
    } else {
      return next(createError(403, 'Not authorized'));
    }
  });
};
