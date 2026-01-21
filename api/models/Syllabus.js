import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Syllabus extends Model {}

Syllabus.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    examCode: {
      type: DataTypes.STRING,
      allowNull: false
    },

    subject: {
      type: DataTypes.STRING,
      allowNull: false
    },

    chapter: {
      type: DataTypes.STRING,
      allowNull: false
    },

    orderIndex: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  },
  {
    sequelize,
    modelName: 'Syllabus'
  }
);

export default Syllabus;
