import express from 'express';
import {
  createRole,
  updateRole,
  deleteRole,
  getAllRoles
} from '../controllers/role.controller.js';

import { verifyAdmin } from '../utils/verifyAdmin.js';

const router = express.Router();

/* =======================
   ADMIN ONLY ROUTES
======================= */

// get all roles
router.get('/getAllRoles', verifyAdmin, getAllRoles);

// create role
router.post('/createRole', verifyAdmin, createRole);

// update role
router.put('/updateRole/:id', verifyAdmin, updateRole);

// delete role
router.delete('/deleteRole/:id', verifyAdmin, deleteRole);

export default router;
