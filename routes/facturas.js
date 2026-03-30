const express = require('express');
const router = express.Router();
const Factura = require('../models/Factura');
const Pago = require('../models/Pago');

// GET - Obtener todas las facturas
router.get('/', async (req, res) => {
  try {
    const facturas = await Factura.find()
      .populate('id_paciente', 'nombre apellidos')
      .populate('id_consulta')
      .sort({ fecha: -1 });
    res.json(facturas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener facturas por paciente
router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const facturas = await Factura.find({ id_paciente: req.params.id_paciente })
      .populate('id_consulta')
      .sort({ fecha: -1 });
    res.json(facturas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener una factura por ID
router.get('/:id', async (req, res) => {
  try {
    const factura = await Factura.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos')
      .populate('id_consulta');
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }
    res.json(factura);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Crear una nueva factura
router.post('/', async (req, res) => {
  try {
    // Generar número de factura automático
    const count = await Factura.countDocuments();
    const numeroFactura = `FAC-${String(count + 1).padStart(6, '0')}`;
    
    const factura = new Factura({
      ...req.body,
      numero_factura: numeroFactura,
      saldo_pendiente: req.body.monto_total
    });
    
    const nuevaFactura = await factura.save();
    
    // Si es de contado, crear pago automático
    if (req.body.metodo_pago === 'contado') {
      const pago = new Pago({
        id_factura: nuevaFactura._id,
        fecha_pago: nuevaFactura.fecha,
        monto: nuevaFactura.monto_total,
        tipo_pago: nuevaFactura.tipo_pago,
        usuario: nuevaFactura.usuario
      });
      await pago.save();
      
      nuevaFactura.saldo_pendiente = 0;
      nuevaFactura.estado = 'pagada';
      await nuevaFactura.save();
    }
    
    res.status(201).json(nuevaFactura);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Actualizar una factura
router.put('/:id', async (req, res) => {
  try {
    const factura = await Factura.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }
    res.json(factura);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Eliminar una factura
router.delete('/:id', async (req, res) => {
  try {
    const factura = await Factura.findByIdAndDelete(req.params.id);
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }
    // Eliminar pagos asociados
    await Pago.deleteMany({ id_factura: req.params.id });
    res.json({ message: 'Factura eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
