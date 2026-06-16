const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre:      { type: String, required: true },
  precio:      { type: Number, required: true },
  stock:       { type: Number, default: 1 },
  categoria:   { type: String, required: true },
  descripcion: { type: String, default: '' },
  activo:      { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Producto', productoSchema);