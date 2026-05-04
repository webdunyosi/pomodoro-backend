require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const pomodoroRoutes = require('./routes/pomodoro');

const app = express();

// Middleware (CORS orqali Frontend'ga ruxsat berish va JSON formatni o'qish)
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));
app.use(express.json());

// Marshrutlarni ulash
app.use('/api/pomodoro', pomodoroRoutes);

// MongoDB'ga ulanish va Serverni yoqish
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas bazasiga muvaffaqiyatli ulandi");
    app.listen(PORT, () => {
      console.log(`🚀 Server http://localhost:${PORT} portida ishga tushdi`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB ga ulanishda xatolik:", error.message);
  });