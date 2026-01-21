// 🔥 LOAD ENV FIRST (MUST BE AT VERY TOP)
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import roleRoute from './routes/role.js';
import authRoute from './routes/auth.js';
import userRoute from './routes/user.js';
import productRoute from './routes/product.js';
import examRoute from './routes/exam.routes.js';
import adminAnalyticsRoutes from './routes/adminAnalytics.routes.js';
import { seedExamSections } from './seed/seedExamSections.js';
import suggestionRoutes from './routes/suggestion.routes.js';
import syllabusRoutes from './routes/syllabus.routes.js';



// ✅ Import sequelize AFTER dotenv.config()
import sequelize from './config/database.js';

const app = express();

/* =======================
   Middlewares
======================= */
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
  })
);

app.options('*', cors());

/* =======================
   Routes
======================= */
app.use('/api/role', roleRoute);
app.use('/api/auth', authRoute);
app.use('/api/user', userRoute);
app.use('/api/product', productRoute);
app.use('/api/exam', examRoute);
app.use('/api/admin/analytics', adminAnalyticsRoutes);
app.use('/api/suggestions', suggestionRoutes);
app.use('/api/syllabus', syllabusRoutes);



/* =======================
   Global Error Handler
======================= */
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Something went wrong';

  res.status(statusCode).json({
    success: [200, 201, 204].includes(statusCode),
    status: statusCode,
    message
  });
});

/* =======================
   Start Server AFTER DB
======================= */
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected');
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced');

    //await sequelize.sync(); // dev only
    await seedExamSections(); // safe (findOrCreate)


    app.listen(8800, () => {
      console.log('🚀 Backend running on port 8800');
    });
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
};

startServer();
