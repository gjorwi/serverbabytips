const express = require('express');
const router = express.Router();
const Recordatorio = require('../models/Recordatorio');

router.get('/', async (req, res) => {
  try {
    const recordatorios = await Recordatorio.find()
      .populate('id_paciente', 'nombre apellidos')
      .sort({ fecha: 1 });
    res.json(recordatorios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const recordatorios = await Recordatorio.find({ id_paciente: req.params.id_paciente })
      .sort({ fecha: 1 });
    res.json(recordatorios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const recordatorio = await Recordatorio.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos');
    if (!recordatorio) {
      return res.status(404).json({ message: 'Recordatorio no encontrado' });
    }
    res.json(recordatorio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  const recordatorio = new Recordatorio(req.body);
  try {
    const nuevoRecordatorio = await recordatorio.save();
    res.status(201).json(nuevoRecordatorio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const recordatorio = await Recordatorio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!recordatorio) {
      return res.status(404).json({ message: 'Recordatorio no encontrado' });
    }
    res.json(recordatorio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const recordatorio = await Recordatorio.findByIdAndDelete(req.params.id);
    if (!recordatorio) {
      return res.status(404).json({ message: 'Recordatorio no encontrado' });
    }
    res.json({ message: 'Recordatorio eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
