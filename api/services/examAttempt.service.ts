import ExamPattern from '../models/ExamPattern.js';
import ExamPatternSection from '../models/ExamPatternSection.js';

/* ---------------- TYPES ---------------- */

interface SectionInput {
  sectionName: string;
  correct: number;
  wrong: number;
}

interface PatternSection {
  name: string;
  totalQuestions: number;
  marksPerQuestion: number;
  negativeMarks: number;
}

interface ExamPatternWithSections {
  id: number;
  examId: number;
  sections: PatternSection[];
}

interface CalculatedSection {
  sectionName: string;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
}

interface AttemptResult {
  totalScore: number;
  sections: CalculatedSection[];
}

/* ---------------- SERVICE ---------------- */

export const calculateAttemptScores = async (
  examId: number,
  sectionInputs: SectionInput[]
): Promise<AttemptResult> => {
  // 1️⃣ Fetch exam pattern + sections
  const pattern = await ExamPattern.findOne({
    where: { examId },
    include: [
      {
        model: ExamPatternSection,
        as: 'sections'
      }
    ]
  });

  if (!pattern) {
    throw new Error(`Exam pattern not found for examId ${examId}`);
  }

  // 👇 Explicit casting (THIS FIXES TS ERRORS)
  const patternData = pattern.toJSON() as ExamPatternWithSections;

  if (!patternData.sections || patternData.sections.length === 0) {
    throw new Error('No sections configured for this exam');
  }

  let totalScore = 0;
  const calculatedSections: CalculatedSection[] = [];

  // 2️⃣ Calculate score section-wise
  for (const input of sectionInputs) {
    const section = patternData.sections.find(
      s => s.name === input.sectionName
    );

    if (!section) {
      throw new Error(`Invalid section: ${input.sectionName}`);
    }

    const attempted = input.correct + input.wrong;
    const unattempted = section.totalQuestions - attempted;

    if (attempted > section.totalQuestions || unattempted < 0) {
      throw new Error(`Invalid attempt count for section ${section.name}`);
    }

    const score =
      input.correct * section.marksPerQuestion -
      input.wrong * section.negativeMarks;

    totalScore += score;

    calculatedSections.push({
      sectionName: section.name,
      correct: input.correct,
      wrong: input.wrong,
      unattempted,
      score
    });
  }

  return {
    totalScore,
    sections: calculatedSections
  };
};
