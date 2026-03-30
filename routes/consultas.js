const express = require('express');
const router = express.Router();
const Consulta = require('../models/Consulta');

// GET - Obtener todas las consultas
router.get('/', async (req, res) => {
  try {
    const consultas = await Consulta.find()
      .populate('id_paciente', 'nombre apellidos')
      .sort({ fecha: -1 });
    res.json(consultas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener consultas por paciente
router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const consultas = await Consulta.find({ id_paciente: req.params.id_paciente })
      .sort({ fecha: -1 });
    res.json(consultas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener una consulta por ID
router.get('/:id', async (req, res) => {
  try {
    const consulta = await Consulta.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos');
    if (!consulta) {
      return res.status(404).json({ message: 'Consulta no encontrada' });
    }
    res.json(consulta);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Crear una nueva consulta
router.post('/', async (req, res) => {
  const consulta = new Consulta(req.body);
  try {
    const nuevaConsulta = await consulta.save();
    res.status(201).json(nuevaConsulta);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Actualizar una consulta
router.put('/:id', async (req, res) => {
  try {
    const consulta = await Consulta.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!consulta) {
      return res.status(404).json({ message: 'Consulta no encontrada' });
    }
    res.json(consulta);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Eliminar una consulta
router.delete('/:id', async (req, res) => {
  try {
    const consulta = await Consulta.findByIdAndDelete(req.params.id);
    if (!consulta) {
      return res.status(404).json({ message: 'Consulta no encontrada' });
    }
    res.json({ message: 'Consulta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
