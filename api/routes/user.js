import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateProfile
} from '../controllers/user.controller.js';

import {
  verifyAdmin,
  verifySelfOrAdmin,
  verifyToken
} from '../utils/verifyAdmin.js';

const router = express.Router();

/* =======================
   ADMIN ONLY
======================= */

// Admin can view all users
router.get('/getAllUsers', verifyAdmin, getAllUsers);

/* =======================
   USER / ADMIN
======================= */

// User can view own profile
// Admin can view any user
router.get('/getUser/:id', verifySelfOrAdmin, getUserById);

// Logged-in user updates own profile
router.put('/updateProfile', verifyToken, updateProfile);

export default router;
