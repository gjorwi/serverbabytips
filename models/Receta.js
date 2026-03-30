const mongoose = require('mongoose');

const recetaSchema = new mongoose.Schema({
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  fecha: {
    type: Date,
    required: true,
    default: Date.now
  },
  medicamento: {
    type: String,
    required: true
  },
  dosis: {
    type: String,
    required: true
  },
  frecuencia: {
    type: String,
    required: true
  },
  duracion: {
    type: String,
    required: true
  },
  indicaciones: {
    type: String
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Receta', recetaSchema);
