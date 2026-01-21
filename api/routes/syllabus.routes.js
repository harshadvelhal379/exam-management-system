import express from 'express';
import {
  createSyllabus,
  updateSyllabus,
  deleteSyllabus,
  getSyllabusByExam,
  toggleChapterStatus,
  getUserProgressSummary
} from '../controllers/syllabus.controller.js';

import  { verifyToken } from '../utils/verifyToken.js';
import { verifyAdmin } from '../utils/verifyAdmin.js';

const router = express.Router();

/* ADMIN */
router.post('/', verifyToken, verifyAdmin, createSyllabus);
router.put('/:id', verifyToken, verifyAdmin, updateSyllabus);
router.delete('/:id', verifyToken, verifyAdmin, deleteSyllabus);

/* USER */
router.get('/exam/:examCode', verifyToken, getSyllabusByExam);
router.post('/toggle/:syllabusId', verifyToken, toggleChapterStatus);
router.get('/progress/:examCode', verifyToken, getUserProgressSummary);

export default router;
