const express = require('express');
const router = express.Router();
const Receta = require('../models/Receta');

router.get('/', async (req, res) => {
  try {
    const recetas = await Receta.find()
      .populate('id_paciente', 'nombre apellidos')
      .sort({ fecha: -1 });
    res.json(recetas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const recetas = await Receta.find({ id_paciente: req.params.id_paciente })
      .sort({ fecha: -1 });
    res.json(recetas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const receta = await Receta.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos');
    if (!receta) {
      return res.status(404).json({ message: 'Receta no encontrada' });
    }
    res.json(receta);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  const receta = new Receta(req.body);
  try {
    const nuevaReceta = await receta.save();
    res.status(201).json(nuevaReceta);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const receta = await Receta.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!receta) {
      return res.status(404).json({ message: 'Receta no encontrada' });
    }
    res.json(receta);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const receta = await Receta.findByIdAndDelete(req.params.id);
    if (!receta) {
      return res.status(404).json({ message: 'Receta no encontrada' });
    }
    res.json({ message: 'Receta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
