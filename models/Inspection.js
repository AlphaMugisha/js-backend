const mongoose = require('mongoose');

const inspectionSchema = new mongoose.Schema({
  extinguisherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Extinguisher',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  inspector: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Inspection', inspectionSchema);
