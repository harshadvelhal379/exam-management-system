// models/MockSectionScore.js
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class MockSectionScore extends Model {}

MockSectionScore.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  correctAnswers: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  wrongAnswers: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  unattempted: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sectionScore: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'MockSectionScore'
});

export default MockSectionScore;
