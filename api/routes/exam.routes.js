import express from 'express';
import {
  deleteExam,
  getAllExams,
  getExam,
  insertExam,
  updateExam
} from '../controllers/exam.controller.js';

import { verifyAdmin } from '../utils/verifyAdmin.js';

const router = express.Router();

/* =======================
   PUBLIC ROUTES
======================= */
router.get('/getAllExams', getAllExams);
router.get('/getExam/:id', getExam);

/* =======================
   ADMIN ONLY ROUTES
======================= */
router.post('/createExam', verifyAdmin, insertExam);
router.put('/updateExam/:id', verifyAdmin, updateExam);
router.delete('/deleteExam/:id', verifyAdmin, deleteExam);

export default router;
