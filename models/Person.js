const mongoose = require('mongoose');

// -----------------------------
// Define Person Schema and Model
// -----------------------------
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// Export Person
module.exports = mongoose.model('Person', personSchema);
