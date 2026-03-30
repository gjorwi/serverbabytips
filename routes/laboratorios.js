const express = require('express');
const router = express.Router();
const Laboratorio = require('../models/Laboratorio');

router.get('/', async (req, res) => {
  try {
    const laboratorios = await Laboratorio.find()
      .populate('id_paciente', 'nombre apellidos')
      .sort({ fecha_orden: -1 });
    res.json(laboratorios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/paciente/:id_paciente', async (req, res) => {
  try {
    const laboratorios = await Laboratorio.find({ id_paciente: req.params.id_paciente })
      .sort({ fecha_orden: -1 });
    res.json(laboratorios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const laboratorio = await Laboratorio.findById(req.params.id)
      .populate('id_paciente', 'nombre apellidos');
    if (!laboratorio) {
      return res.status(404).json({ message: 'Laboratorio no encontrado' });
    }
    res.json(laboratorio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  const laboratorio = new Laboratorio(req.body);
  try {
    const nuevoLaboratorio = await laboratorio.save();
    res.status(201).json(nuevoLaboratorio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const laboratorio = await Laboratorio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!laboratorio) {
      return res.status(404).json({ message: 'Laboratorio no encontrado' });
    }
    res.json(laboratorio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const laboratorio = await Laboratorio.findByIdAndDelete(req.params.id);
    if (!laboratorio) {
      return res.status(404).json({ message: 'Laboratorio no encontrado' });
    }
    res.json({ message: 'Laboratorio eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
