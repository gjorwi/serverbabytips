const mongoose = require('mongoose');

const recordatorioSchema = new mongoose.Schema({
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  tipo: {
    type: String,
    enum: ['cita', 'vacuna', 'medicamento', 'seguimiento'],
    required: true
  },
  titulo: {
    type: String,
    required: true
  },
  descripcion: {
    type: String
  },
  fecha: {
    type: Date,
    required: true
  },
  completado: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Recordatorio', recordatorioSchema);
