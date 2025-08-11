const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  summary: String,
  details: String,
  status: String
});

module.exports = mongoose.model('Project', projectSchema);