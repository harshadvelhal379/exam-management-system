import { calculateAttemptScores } from '../services/examAttempt.service';
import { ExamAttempt } from '../models/ExamAttempt';
import { ExamAttemptSection } from '../models/ExamAttemptSection';

export const createExamAttempt = async (req, res) => {
  const userId = req.user.id;
  const { examId, sections } = req.body;

  // 1️⃣ Calculate scores from DB rules
  const { totalScore, sections: calculatedSections } =
    await calculateAttemptScores(examId, sections);

  // 2️⃣ Get attempt number
  const attemptCount = await ExamAttempt.count({
    where: { userId, examId }
  });

  // 3️⃣ Save attempt (transaction recommended)
  const attempt = await ExamAttempt.create({
    userId,
    examId,
    attemptNumber: attemptCount + 1,
    totalScore
  });

  // 4️⃣ Save section-wise scores
  for (const sec of calculatedSections) {
    await ExamAttemptSection.create({
      examAttemptId: attempt.id,
      ...sec
    });
  }

  res.status(201).json({
    message: 'Mock attempt saved successfully',
    totalScore
  });
};
