const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  mobile: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Should be hashed
  name: { type: String, required: true },
  role: { type: String, enum: ['farmer', 'buyer'], required: true },
  location: String,
  organization: String, // Farmer -> Farm Name, Buyer -> Biz Name
  vehicles: [{ number: String, capacity: String }], // Only for Buyers
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
