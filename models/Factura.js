const mongoose = require('mongoose');

const facturaSchema = new mongoose.Schema({
  numero_factura: {
    type: String,
    required: true,
    unique: true
  },
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  id_consulta: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Consulta'
  },
  fecha: {
    type: Date,
    required: true,
    default: Date.now
  },
  monto_total: {
    type: Number,
    required: true
  },
  saldo_pendiente: {
    type: Number,
    required: true
  },
  moneda: {
    type: String,
    enum: ['dolar', 'bolivares'],
    required: true,
    default: 'dolar'
  },
  metodo_pago: {
    type: String,
    enum: ['contado', 'credito', 'mixto'],
    required: true
  },
  tipo_pago: {
    type: String,
    enum: ['fisico', 'transferencia', 'pago_movil'],
    required: true
  },
  estado: {
    type: String,
    enum: ['pagada', 'pendiente', 'abonada', 'vencida'],
    default: 'pendiente'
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

module.exports = mongoose.model('Factura', facturaSchema);
