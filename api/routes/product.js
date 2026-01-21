import express from 'express';
import {
  deleteProduct,
  getAllProduct,
  getProduct,
  insertProduct,
getProductDetails, 
  updateProduct
} from '../controllers/product.controller.js';

import { verifyAdmin } from '../utils/verifyAdmin.js';

const router = express.Router();

/* =======================
   PUBLIC ROUTES
======================= */
router.get('/getAllProduct', getAllProduct);
router.get('/getProduct/:id', getProduct);
router.get('/details/:id', getProductDetails);

/* =======================
   ADMIN ONLY ROUTES
======================= */
router.post('/createProduct', verifyAdmin, insertProduct);
router.put('/updateProduct/:id', verifyAdmin, updateProduct);
router.delete('/deleteProduct/:id', verifyAdmin, deleteProduct);

export default router;
