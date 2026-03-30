const express = require('express');
const router = express.Router();
const Vacuna = require('../models/Vacuna');

router.get('/', async (req, res) => {
  try {
    const vacunas = await Vacuna.find()
      .populate('id_paciente', 'nombre apellidos')
      .sort({ fecha_aplicacion: -1 });
    res.json(vacunas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const vacunas = await Vacuna.find({ id_paciente: req.params.id_paciente })
      .sort({ fecha_aplicacion: -1 });
    res.json(vacunas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const vacuna = await Vacuna.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos');
    if (!vacuna) {
      return res.status(404).json({ message: 'Vacuna no encontrada' });
    }
    res.json(vacuna);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  const vacuna = new Vacuna(req.body);
  try {
    const nuevaVacuna = await vacuna.save();
    res.status(201).json(nuevaVacuna);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const vacuna = await Vacuna.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!vacuna) {
      return res.status(404).json({ message: 'Vacuna no encontrada' });
    }
    res.json(vacuna);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const vacuna = await Vacuna.findByIdAndDelete(req.params.id);
    if (!vacuna) {
      return res.status(404).json({ message: 'Vacuna no encontrada' });
    }
    res.json({ message: 'Vacuna eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
