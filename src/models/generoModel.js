const mongoose = require('mongoose');

const GeneroSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    unique: true,
    trim: true
  }
}, { timestamps: true });

const Genero = mongoose.model('Genero', GeneroSchema);
module.exports = Genero;
