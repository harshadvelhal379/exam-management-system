import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class ExamPatternSection extends Model {}

ExamPatternSection.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    totalQuestions: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    marksPerQuestion: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    negativeMarks: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: 'exam_pattern_sections',
    timestamps: false
  }
);

export default ExamPatternSection;
