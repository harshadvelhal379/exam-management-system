import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class ExamAttemptSection extends Model {}

ExamAttemptSection.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    sectionName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    correct: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    wrong: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    unattempted: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    score: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: 'exam_attempt_sections',
    timestamps: false
  }
);

export default ExamAttemptSection;
