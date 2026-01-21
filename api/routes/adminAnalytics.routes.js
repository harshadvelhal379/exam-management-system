import express from 'express';
import { verifyAdmin } from '../utils/verifyAdmin.js';
import { getUserExamInsights } from '../controllers/adminAnalytics.controller.js';

const router = express.Router();

/* ==========================
   ADMIN ANALYTICS
========================== */

router.get('/user-exam-insights', verifyAdmin, getUserExamInsights);

export default router;
