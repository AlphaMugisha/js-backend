const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
  extinguisherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Extinguisher',
    required: true
  },
  actions: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  conditions: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Maintenance', maintenanceSchema);
