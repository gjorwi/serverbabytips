require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const app = express();

// Conectar a MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/pacientes', require('./routes/pacientes'));
app.use('/api/consultas', require('./routes/consultas'));
app.use('/api/vacunas', require('./routes/vacunas'));
app.use('/api/recetas', require('./routes/recetas'));
app.use('/api/laboratorios', require('./routes/laboratorios'));
app.use('/api/facturas', require('./routes/facturas'));
app.use('/api/pagos', require('./routes/pagos'));
app.use('/api/citas', require('./routes/citas'));
app.use('/api/recordatorios', require('./routes/recordatorios'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: 'BabyTics API Server',
    version: '1.0.0',
    endpoints: {
      pacientes: '/api/pacientes',
      consultas: '/api/consultas',
      vacunas: '/api/vacunas',
      recetas: '/api/recetas',
      laboratorios: '/api/laboratorios',
      facturas: '/api/facturas',
      pagos: '/api/pagos',
      citas: '/api/citas',
      recordatorios: '/api/recordatorios'
    }
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📊 Modo: ${process.env.NODE_ENV || 'development'}`);
});
