import express from 'express';
import { addReview } from '../controllers/review.controller.js';
import { verifyToken } from '../utils/verifyToken.js';

const router = express.Router();

router.post('/add', verifyToken, addReview);

export default router;
