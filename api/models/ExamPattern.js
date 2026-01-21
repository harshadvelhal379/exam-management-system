import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Exam from './exam.model.js';

const ExamPattern = sequelize.define('ExamPattern', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  examId: {
    type: DataTypes.INTEGER,   // ✅ MUST MATCH Exam.id
    allowNull: false,
    unique: true
  }
}, {
  tableName: 'exam_patterns'
});

ExamPattern.belongsTo(Exam, {
  foreignKey: 'examId',
  onDelete: 'CASCADE'
});

Exam.hasOne(ExamPattern, {
  foreignKey: 'examId'
});

export default ExamPattern;
