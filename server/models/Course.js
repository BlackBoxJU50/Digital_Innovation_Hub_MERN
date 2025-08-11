const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: {
    type: String,
    enum: ['academic', 'skill', 'kids'],
    required: true
  },
  image: String,
  featured: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Course', courseSchema);