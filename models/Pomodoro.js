const mongoose = require('mongoose');

const PomodoroSchema = new mongoose.Schema({
  userId: { 
    type: String, 
    required: true,
    default: 'default_user' 
  },
  completedCount: { 
    type: Number, 
    default: 0 
  }
}, { timestamps: true });

module.exports = mongoose.model('Pomodoro', PomodoroSchema);