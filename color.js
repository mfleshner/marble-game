const mongoose = require('mongoose');

var colorSchema = new mongoose.Schema(
  { color: String, cards: Number, taken: Boolean }
);

module.exports = mongoose.model('Color', colorSchema);
