const express = require('express');
const router = express.Router();
const Pago = require('../models/Pago');
const Factura = require('../models/Factura');

// GET - Obtener todos los pagos
router.get('/', async (req, res) => {
  try {
    const pagos = await Pago.find()
      .populate({
        path: 'id_factura',
        populate: { path: 'id_paciente', select: 'nombre apellidos' }
      })
      .sort({ fecha_pago: -1 });
    res.json(pagos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener pagos por factura
router.get('/factura/:id_factura', async (req, res) => {
  try {
    const pagos = await Pago.find({ id_factura: req.params.id_factura })
      .sort({ fecha_pago: -1 });
    res.json(pagos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener un pago por ID
router.get('/:id', async (req, res) => {
  try {
    const pago = await Pago.findById(req.params.id)
      .populate({
        path: 'id_factura',
        populate: { path: 'id_paciente', select: 'nombre apellidos' }
      });
    if (!pago) {
      return res.status(404).json({ message: 'Pago no encontrado' });
    }
    res.json(pago);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Crear un nuevo pago (abono)
router.post('/', async (req, res) => {
  try {
    const factura = await Factura.findById(req.body.id_factura);
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }

    // Validar que el monto no exceda el saldo pendiente
    if (req.body.monto > factura.saldo_pendiente) {
      return res.status(400).json({ 
        message: 'El monto del pago excede el saldo pendiente' 
      });
    }

    const pago = new Pago(req.body);
    const nuevoPago = await pago.save();

    // Actualizar saldo de la factura
    factura.saldo_pendiente -= req.body.monto;
    
    // Actualizar estado de la factura
    if (factura.saldo_pendiente === 0) {
      factura.estado = 'pagada';
    } else if (factura.saldo_pendiente < factura.monto_total) {
      factura.estado = 'abonada';
    }
    
    await factura.save();

    res.status(201).json(nuevoPago);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Actualizar un pago
router.put('/:id', async (req, res) => {
  try {
    const pagoAnterior = await Pago.findById(req.params.id);
    if (!pagoAnterior) {
      return res.status(404).json({ message: 'Pago no encontrado' });
    }

    const factura = await Factura.findById(pagoAnterior.id_factura);
    
    // Revertir el pago anterior
    factura.saldo_pendiente += pagoAnterior.monto;
    
    // Aplicar el nuevo monto
    factura.saldo_pendiente -= req.body.monto;
    
    // Actualizar estado
    if (factura.saldo_pendiente === 0) {
      factura.estado = 'pagada';
    } else if (factura.saldo_pendiente < factura.monto_total) {
      factura.estado = 'abonada';
    } else {
      factura.estado = 'pendiente';
    }
    
    await factura.save();

    const pago = await Pago.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.json(pago);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Eliminar un pago
router.delete('/:id', async (req, res) => {
  try {
    const pago = await Pago.findById(req.params.id);
    if (!pago) {
      return res.status(404).json({ message: 'Pago no encontrado' });
    }

    // Revertir el saldo en la factura
    const factura = await Factura.findById(pago.id_factura);
    factura.saldo_pendiente += pago.monto;
    
    // Actualizar estado
    if (factura.saldo_pendiente === factura.monto_total) {
      factura.estado = 'pendiente';
    } else if (factura.saldo_pendiente > 0) {
      factura.estado = 'abonada';
    }
    
    await factura.save();
    await Pago.findByIdAndDelete(req.params.id);

    res.json({ message: 'Pago eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
