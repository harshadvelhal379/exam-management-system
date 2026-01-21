// models/MockAttempt.js
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class MockAttempt extends Model {}

MockAttempt.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  mockName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  totalScore: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'MockAttempt'
});

export default MockAttempt;
