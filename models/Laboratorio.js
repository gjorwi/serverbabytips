const mongoose = require('mongoose');

const laboratorioSchema = new mongoose.Schema({
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  prueba: {
    type: String,
    required: true
  },
  fecha_orden: {
    type: Date,
    required: true
  },
  fecha_resultado: {
    type: Date
  },
  resultado: {
    type: String
  },
  foto_resultado: {
    type: String
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Laboratorio', laboratorioSchema);
