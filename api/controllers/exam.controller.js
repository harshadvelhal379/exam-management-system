import { Exam } from '../models/index.js';
import sequelize from '../config/database.js';

/* =========================================================
   INSERT EXAM (ADMIN ONLY)
========================================================= */
export const insertExam = async (req, res) => {
  try {
    const exam = await Exam.create({
      name: req.body.name,
      conductingBody: req.body.conductingBody,
      examFee: req.body.examFee,
      description: req.body.description,
      examCode: req.body.examCode,
      syllabus: req.body.syllabus,
      language: req.body.language,
      examType: req.body.examType,
      image: req.body.image,
      applicants: req.body.applicants,
      examDate: req.body.examDate
    });

    return res.status(201).json({
      message: 'Exam added successfully',
      exam
    });
  } catch (error) {
    console.error(error);

    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.errors.map(e => e.message)
      });
    }

    return res.status(500).json({
      message: 'Failed to add exam'
    });
  }
};

/* =========================================================
   DELETE EXAM (ADMIN ONLY)
========================================================= */
export const deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findByPk(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: 'Exam not found'
      });
    }

    await exam.destroy();

    return res.json({
      message: 'Exam deleted successfully'
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to delete exam'
    });
  }
};

/* =========================================================
   UPDATE EXAM (ADMIN ONLY)
========================================================= */
export const updateExam = async (req, res) => {
  try {
    const exam = await Exam.findByPk(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: 'Exam not found'
      });
    }

    await exam.update(req.body);

    return res.json({
      message: 'Exam updated successfully',
      exam
    });
  } catch (error) {
    console.error(error);

    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.errors.map(e => e.message)
      });
    }

    return res.status(500).json({
      message: 'Failed to update exam'
    });
  }
};

/* =========================================================
   GET ALL EXAMS (PUBLIC)
========================================================= */
export const getAllExams = async (req, res) => {
  try {
    const exams = await Exam.findAll({
      attributes: [
        'id',
        'name',
        'conductingBody',
        'examFee',
        'image',
        'examDate'
      ],
      order: [['examDate', 'ASC']]
    });

    return res.json(exams);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to fetch exams'
    });
  }
};

/* =========================================================
   GET SINGLE EXAM (PUBLIC)
========================================================= */
export const getExam = async (req, res) => {
  try {
    const exam = await Exam.findByPk(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: 'Exam not found'
      });
    }

    return res.json(exam);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to fetch exam'
    });
  }
};
