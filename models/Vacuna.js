const mongoose = require('mongoose');

const vacunaSchema = new mongoose.Schema({
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  nombre: {
    type: String,
    required: true
  },
  fecha_aplicacion: {
    type: Date,
    required: true
  },
  dosis: {
    type: String
  },
  lote: {
    type: String
  },
  proxima_dosis: {
    type: Date
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Vacuna', vacunaSchema);
