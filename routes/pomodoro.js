const express = require('express');
const router = express.Router();
const Pomodoro = require('../models/Pomodoro');

// Holatni olish (GET request)
router.get('/', async (req, res) => {
  try {
    let pomodoro = await Pomodoro.findOne({ userId: 'default_user' });
    
    // Agar bazada hali ma'lumot bo'lmasa, yangi 0 holatida yaratamiz
    if (!pomodoro) {
      pomodoro = await Pomodoro.create({ userId: 'default_user', completedCount: 0 });
    }
    
    res.json(pomodoro);
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
});

// Holatni yangilash (PUT request)
router.put('/', async (req, res) => {
  try {
    const { completedCount } = req.body;

    // Bazadan qidiradi, topsa yangilaydi, topmasa yangi yaratadi (upsert: true)
    const updatedPomodoro = await Pomodoro.findOneAndUpdate(
      { userId: 'default_user' },
      { completedCount: completedCount },
      { new: true, upsert: true }
    );

    res.json(updatedPomodoro);
  } catch (error) {
    res.status(500).json({ message: "Holatni saqlashda xatolik", error: error.message });
  }
});

module.exports = router;