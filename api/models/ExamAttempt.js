import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class ExamAttempt extends Model {}

ExamAttempt.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'user_id'
    },

    examId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'exam_id'
    },

    attemptNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'attempt_number'
    },

    totalScore: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: 'exam_attempts',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['user_id', 'exam_id', 'attempt_number']
      }
    ]
  }
);

export default ExamAttempt;
