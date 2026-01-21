import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class UserSyllabusProgress extends Model {}

UserSyllabusProgress.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    isCompleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    completedAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: 'UserSyllabusProgress'
  }
);

export default UserSyllabusProgress;
