const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: String,
  passwordHash: String,
  isSubscribed: { type: Boolean, default: false },
  selectedCourse: String,
});

module.exports = mongoose.model('User', userSchema);