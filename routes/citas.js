const express = require('express');
const router = express.Router();
const Cita = require('../models/Cita');

router.get('/', async (req, res) => {
  try {
    const citas = await Cita.find()
      .populate('id_paciente', 'nombre apellidos')
      .sort({ fecha: -1 });
    res.json(citas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const citas = await Cita.find({ id_paciente: req.params.id_paciente })
      .sort({ fecha: -1 });
    res.json(citas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cita = await Cita.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos');
    if (!cita) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json(cita);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  const cita = new Cita(req.body);
  try {
    const nuevaCita = await cita.save();
    res.status(201).json(nuevaCita);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const cita = await Cita.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!cita) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json(cita);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const cita = await Cita.findByIdAndDelete(req.params.id);
    if (!cita) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json({ message: 'Cita eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
