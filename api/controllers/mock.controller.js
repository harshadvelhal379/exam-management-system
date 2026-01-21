// controllers/mock.controller.js
export const addMockAttempt = async (req, res) => {
  const userId = req.user.id;
  const { examId, mockName, sections } = req.body;

  let totalScore = 0;

  const mock = await MockAttempt.create({
    userId,
    examId,
    mockName,
    totalScore: 0
  });

  for (const s of sections) {
    const section = await ExamSection.findByPk(s.sectionId);

    const sectionScore =
      (s.correct * section.marksPerQuestion) -
      (s.wrong * section.negativeMark);

    totalScore += sectionScore;

    await MockSectionScore.create({
      mockAttemptId: mock.id,
      examSectionId: s.sectionId,
      correctAnswers: s.correct,
      wrongAnswers: s.wrong,
      unattempted:
        section.totalQuestions - (s.correct + s.wrong),
      sectionScore
    });
  }

  await mock.update({ totalScore });

  res.status(201).json({ message: 'Mock added', totalScore });

  if (s.correct < 0 || s.wrong < 0) {
  return res.status(400).json({
    message: 'Invalid negative values'
  });
}

if (s.correct + s.wrong > section.totalQuestions) {
  return res.status(400).json({
    message: `Invalid answers count for ${section.sectionName}`
  });
}

};
