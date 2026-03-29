const mongoose = require('mongoose');

const HarvestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // The owner of the log
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional link to specific buyer
  date: { type: Date, default: Date.now },
  product: { type: String, required: true }, // 'Balm', 'Prawns', 'Crabs'
  weight: { type: Number, required: true },
  vehicle: { type: String }, // For logistics tracking
  bags: { type: Number },
}, { timestamps: true });

module.exports = mongoose.model('Harvest', HarvestSchema);
