import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Exam extends Model {}

Exam.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    conductingBody: {
      type: DataTypes.STRING,
      allowNull: false
    },

    examFee: {
      type: DataTypes.FLOAT,
      allowNull: false
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    examCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    syllabus: DataTypes.STRING,
    language: DataTypes.STRING,
    examType: DataTypes.STRING,  // changed from 'category' to 'examType'
    image: DataTypes.STRING,     // Optional: exam image
    applicants: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },

    examDate: {
      type: DataTypes.DATE,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: 'Exam'
  }
);

export default Exam;
