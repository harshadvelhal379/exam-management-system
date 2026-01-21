import express from 'express';
import { verifyAdmin } from '../utils/verifyAdmin.js';
import {
  addSuggestion,
  getAllSuggestions,
  toggleSuggestionStatus,
  deleteSuggestion,
  getActiveSuggestionsByExam
} from '../controllers/suggestion.controller.js';

const router = express.Router();

/* ==========================
   ADMIN ROUTES
========================== */

router.get('/', verifyAdmin, getAllSuggestions);
router.post('/', verifyAdmin, addSuggestion);
router.put('/:id/toggle', verifyAdmin, toggleSuggestionStatus);
router.delete('/:id', verifyAdmin, deleteSuggestion);

/* ==========================
   PUBLIC / USER ROUTES
========================== */
router.get('/public/:examCode', getActiveSuggestionsByExam);

export default router;
