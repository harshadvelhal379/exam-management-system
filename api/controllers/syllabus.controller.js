import { Syllabus, UserSyllabusProgress } from '../models/index.js';

/* ADMIN: Create chapter */
export const createSyllabus = async (req, res) => {
  const { examCode, subject, chapter, orderIndex } = req.body;

  const syllabus = await Syllabus.create({
    examCode,
    subject,
    chapter,
    orderIndex
  });

  res.status(201).json(syllabus);
};

/* ADMIN: Update chapter */
export const updateSyllabus = async (req, res) => {
  const syllabus = await Syllabus.findByPk(req.params.id);

  if (!syllabus) return res.status(404).json({ message: 'Not found' });

  await syllabus.update(req.body);
  res.json(syllabus);
};

/* ADMIN: Delete chapter */
export const deleteSyllabus = async (req, res) => {
  await Syllabus.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
};

/* USER: Get syllabus by exam */
export const getSyllabusByExam = async (req, res) => {
  const userId = req.user.id;
  const { examCode } = req.params;

  const syllabus = await Syllabus.findAll({
    where: { examCode },
    order: [['orderIndex', 'ASC']],
    include: [
      {
        model: UserSyllabusProgress,
        where: { userId },
        required: false
      }
    ]
  });

  res.json(syllabus);
};

/* USER: Toggle chapter done */
export const toggleChapterStatus = async (req, res) => {
  const userId = req.user.id;
  const { syllabusId } = req.params;

  let progress = await UserSyllabusProgress.findOne({
    where: { userId, syllabusId }
  });

  if (!progress) {
    progress = await UserSyllabusProgress.create({
      userId,
      syllabusId,
      isCompleted: true,
      completedAt: new Date()
    });
  } else {
    progress.isCompleted = !progress.isCompleted;
    progress.completedAt = progress.isCompleted ? new Date() : null;
    await progress.save();
  }

  res.json(progress);
};

/* USER: Progress summary (for pie chart) */
export const getUserProgressSummary = async (req, res) => {
  const userId = req.user.id;
  const { examCode } = req.params;

  const total = await Syllabus.count({ where: { examCode } });

  const completed = await UserSyllabusProgress.count({
    where: { userId, isCompleted: true },
    include: [
      {
        model: Syllabus,
        where: { examCode }
      }
    ]
  });

  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  res.json({
    total,
    completed,
    percentage
  });
};
