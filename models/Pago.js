const mongoose = require('mongoose');

const pagoSchema = new mongoose.Schema({
  id_factura: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Factura',
    required: true
  },
  fecha_pago: {
    type: Date,
    required: true,
    default: Date.now
  },
  monto: {
    type: Number,
    required: true
  },
  tipo_pago: {
    type: String,
    enum: ['fisico', 'transferencia', 'pago_movil'],
    required: true
  },
  referencia: {
    type: String
  },
  notas: {
    type: String
  },
  usuario: {
    type: String,
    default: 'Dra. Pediatra'
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Pago', pagoSchema);
