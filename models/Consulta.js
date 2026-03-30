const mongoose = require('mongoose');

const consultaSchema = new mongoose.Schema({
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  fecha: {
    type: Date,
    required: true
  },
  motivo: {
    type: String,
    required: true
  },
  peso: {
    type: Number
  },
  talla: {
    type: Number
  },
  perimetro_cefalico: {
    type: Number
  },
  diagnostico: {
    type: String
  },
  tratamiento: {
    type: String
  },
  observaciones: {
    type: String
  },
  monto: {
    type: Number
  },
  moneda: {
    type: String,
    enum: ['dolar', 'bolivares'],
    default: 'dolar'
  },
  tipo_pago: {
    type: String,
    enum: ['fisico', 'transferencia', 'pago_movil'],
    default: 'fisico'
  },
  metodo_pago: {
    type: String,
    enum: ['contado', 'credito', 'mixto'],
    default: 'contado'
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Consulta', consultaSchema);
