import { Exam, ExamSection } from '../models/index.js';

const SSC_EXAMS = [
  {
    examCode: 'SSC-CGL',
    sections: [
      { sectionName: 'Quantitative Aptitude', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'Reasoning', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'English', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'General Awareness', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 }
    ]
  },
  {
    examCode: 'SSC-CHSL',
    sections: [
      { sectionName: 'Quantitative Aptitude', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'Reasoning', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'English', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'General Awareness', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 }
    ]
  },
  {
    examCode: 'SSC-MTS',
    sections: [
      { sectionName: 'Numerical Aptitude', totalQuestions: 25, marksPerQuestion: 1, negativeMark: 0.25 },
      { sectionName: 'Reasoning', totalQuestions: 25, marksPerQuestion: 1, negativeMark: 0.25 },
      { sectionName: 'English', totalQuestions: 25, marksPerQuestion: 1, negativeMark: 0.25 },
      { sectionName: 'General Awareness', totalQuestions: 25, marksPerQuestion: 1, negativeMark: 0.25 }
    ]
  },
  {
    examCode: 'SSC-JE',
    sections: [
      { sectionName: 'General Intelligence', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'General Awareness', totalQuestions: 25, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'Technical Subject', totalQuestions: 100, marksPerQuestion: 2, negativeMark: 0.5 }
    ]
  },
  {
    examCode: 'SSC-GD',
    sections: [
      { sectionName: 'General Intelligence', totalQuestions: 20, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'General Awareness', totalQuestions: 20, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'English/Hindi', totalQuestions: 20, marksPerQuestion: 2, negativeMark: 0.5 },
      { sectionName: 'Mathematics', totalQuestions: 20, marksPerQuestion: 2, negativeMark: 0.5 }
    ]
  }
];

export const seedExamSections = async () => {
  try {
    for (const examConfig of SSC_EXAMS) {
      const exam = await Exam.findOne({
        where: { examCode: examConfig.examCode }
      });

      if (!exam) {
        console.warn(`⚠️ Exam not found: ${examConfig.examCode}`);
        continue;
      }

      for (const section of examConfig.sections) {
        await ExamSection.findOrCreate({
          where: {
            examId: exam.id,
            sectionName: section.sectionName
          },
          defaults: {
            ...section,
            examId: exam.id
          }
        });
      }

      console.log(`✅ Sections seeded for ${examConfig.examCode}`);
    }
  } catch (error) {
    console.error('❌ Exam section seeding failed:', error);
  }
};
