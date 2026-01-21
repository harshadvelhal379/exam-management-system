import { sequelize } from '../models/index.js';

export const getUserExamInsights = async (req, res) => {
  try {
    const data = await sequelize.query(
      `
      SELECT 
        u.id AS "userId",
        CONCAT(u.firstname, ' ', u.lastname) AS "userName",
        e.id AS "examId",
        e.name AS "examName",
        COUNT(ma.id) AS "attemptCount",
        ROUND(AVG(ma.total_score), 2) AS "averageScore"
      FROM "MockAttempts" ma
      JOIN "Users" u ON u.id = ma."userId"
      JOIN "Exams" e ON e.id = ma."examId"
      GROUP BY u.id, e.id
      ORDER BY u.id, e.name
      `,
      { type: sequelize.QueryTypes.SELECT }
    );

    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};
