import { Suggestion } from '../models/index.js';

/* ==========================
   ADMIN CONTROLLERS
========================== */

export const addSuggestion = async (req, res) => {
  try {
    const suggestion = await Suggestion.create({
      examCode: req.body.examCode,
      title: req.body.title,
      description: req.body.description,
      isActive: req.body.isActive ?? true
    });

    res.status(201).json(suggestion);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add suggestion' });
  }
};

export const getAllSuggestions = async (req, res) => {
  try {
    const suggestions = await Suggestion.findAll({
      order: [['createdAt', 'DESC']]
    });

    res.json(suggestions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch suggestions' });
  }
};

export const toggleSuggestionStatus = async (req, res) => {
  try {
    const suggestion = await Suggestion.findByPk(req.params.id);

    if (!suggestion) {
      return res.status(404).json({ message: 'Suggestion not found' });
    }

    suggestion.isActive = !suggestion.isActive;
    await suggestion.save();

    res.json(suggestion);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to toggle status' });
  }
};

export const deleteSuggestion = async (req, res) => {
  try {
    const suggestion = await Suggestion.findByPk(req.params.id);

    if (!suggestion) {
      return res.status(404).json({ message: 'Suggestion not found' });
    }

    await suggestion.destroy();
    res.status(204).send(); // No Content
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete suggestion' });
  }
};

/* ==========================
   USER CONTROLLER
========================== */

export const getActiveSuggestionsByExam = async (req, res) => {
  try {
    const { examCode } = req.params;

    const suggestions = await Suggestion.findAll({
      where: {
        examCode,
        isActive: true
      },
      order: [['createdAt', 'DESC']]
    });

    res.json(suggestions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load suggestions' });
  }
};
