// models/ExamSection.js
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class ExamSection extends Model {}

ExamSection.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  sectionName: {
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
  negativeMark: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'ExamSection'
});

export default ExamSection;
