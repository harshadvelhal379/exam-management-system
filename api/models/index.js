import sequelize from '../config/database.js';

/* =========================
   IMPORT MODELS
========================= */
import User from './User.js';
import Role from './Role.js';
import Product from './Product.js';
import Review from './Review.js';
import Exam from './exam.model.js';
import ExamSection from './ExamSection.js';
import MockAttempt from './MockAttempt.js';
import MockSectionScore from './MockSectionScore.js';
import Suggestion from './Suggestion.js';
import Syllabus from './Syllabus.js';
import UserSyllabusProgress from './UserSyllabusProgress.js';

/* 👉 NEW MODELS FOR ATTEMPT SYSTEM */
import ExamPattern from './ExamPattern.js';
import ExamPatternSection from './ExamPatternSection.js';
import ExamAttempt from './ExamAttempt.js';
import ExamAttemptSection from './ExamAttemptSection.js';

/* =========================
   USER ↔ ROLE (MANY TO MANY)
========================= */
User.belongsToMany(Role, {
  through: 'UserRoles',
  foreignKey: 'userId',
  otherKey: 'roleId'
});

Role.belongsToMany(User, {
  through: 'UserRoles',
  foreignKey: 'roleId',
  otherKey: 'userId'
});

/* =========================
   USER ↔ REVIEW
========================= */
User.hasMany(Review, {
  foreignKey: 'userId',
  as: 'reviews',
  onDelete: 'CASCADE'
});
Review.belongsTo(User, { foreignKey: 'userId', as: 'user' });

/* =========================
   PRODUCT ↔ REVIEW
========================= */
Product.hasMany(Review, {
  foreignKey: 'productId',
  as: 'reviews',
  onDelete: 'CASCADE'
});
Review.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

/* =========================
   EXAM ↔ SECTIONS
========================= */
Exam.hasMany(ExamSection, { foreignKey: 'examId' });
ExamSection.belongsTo(Exam, { foreignKey: 'examId' });

/* =========================
   USER ↔ MOCK
========================= */
User.hasMany(MockAttempt, { foreignKey: 'userId' });
MockAttempt.belongsTo(User, { foreignKey: 'userId' });

/* =========================
   EXAM ↔ MOCK
========================= */
Exam.hasMany(MockAttempt, { foreignKey: 'examId' });
MockAttempt.belongsTo(Exam, { foreignKey: 'examId' });

/* =========================
   MOCK ↔ SECTION SCORES
========================= */
MockAttempt.hasMany(MockSectionScore, { foreignKey: 'mockAttemptId' });
MockSectionScore.belongsTo(MockAttempt, { foreignKey: 'mockAttemptId' });

ExamSection.hasMany(MockSectionScore, { foreignKey: 'examSectionId' });
MockSectionScore.belongsTo(ExamSection, { foreignKey: 'examSectionId' });

/* =========================
   USER ↔ SYLLABUS PROGRESS
========================= */
User.hasMany(UserSyllabusProgress, { foreignKey: 'userId' });
UserSyllabusProgress.belongsTo(User, { foreignKey: 'userId' });

Syllabus.hasMany(UserSyllabusProgress, { foreignKey: 'syllabusId' });
UserSyllabusProgress.belongsTo(Syllabus, { foreignKey: 'syllabusId' });

/* =========================
   EXAM PATTERN
========================= */
Exam.hasOne(ExamPattern, { foreignKey: 'examId' });
ExamPattern.belongsTo(Exam, { foreignKey: 'examId' });

ExamPattern.hasMany(ExamPatternSection, {
  foreignKey: 'examPatternId',
  as: 'sections',
  onDelete: 'CASCADE'
});
ExamPatternSection.belongsTo(ExamPattern, {
  foreignKey: 'examPatternId'
});

/* =========================
   EXAM ATTEMPT
========================= */
User.hasMany(ExamAttempt, { foreignKey: 'userId' });
ExamAttempt.belongsTo(User, { foreignKey: 'userId' });

Exam.hasMany(ExamAttempt, { foreignKey: 'examId' });
ExamAttempt.belongsTo(Exam, { foreignKey: 'examId' });

ExamAttempt.hasMany(ExamAttemptSection, {
  foreignKey: 'examAttemptId',
  as: 'sections',
  onDelete: 'CASCADE'
});
ExamAttemptSection.belongsTo(ExamAttempt, {
  foreignKey: 'examAttemptId'
});

/* =========================
   EXPORTS
========================= */
export {
  sequelize,
  User,
  Role,
  Product,
  Review,
  Exam,
  ExamSection,
  ExamPattern,
  ExamPatternSection,
  ExamAttempt,
  ExamAttemptSection,
  MockAttempt,
  MockSectionScore,
  Suggestion,
  Syllabus,
  UserSyllabusProgress
};
