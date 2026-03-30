# BabyTics API Server

Backend API para el sistema de gestión pediátrica BabyTics.

## 🚀 Tecnologías

- **Node.js** v18+
- **Express.js** - Framework web
- **MongoDB Atlas** - Base de datos
- **Mongoose** - ODM para MongoDB
- **CORS** - Manejo de peticiones cross-origin

## 📦 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

3. Editar `.env` con tus credenciales de MongoDB Atlas:
```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/babytics?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## 🏃 Ejecución

### Modo desarrollo (con nodemon):
```bash
npm run dev
```

### Modo producción:
```bash
npm start
```

El servidor correrá en `http://localhost:5000`

## 📚 Endpoints API

### Pacientes
- `GET /api/pacientes` - Obtener todos los pacientes
- `GET /api/pacientes/:id` - Obtener un paciente
- `POST /api/pacientes` - Crear paciente
- `PUT /api/pacientes/:id` - Actualizar paciente
- `DELETE /api/pacientes/:id` - Eliminar paciente

### Consultas
- `GET /api/consultas` - Obtener todas las consultas
- `GET /api/consultas/paciente/:id_paciente` - Consultas por paciente
- `GET /api/consultas/:id` - Obtener una consulta
- `POST /api/consultas` - Crear consulta
- `PUT /api/consultas/:id` - Actualizar consulta
- `DELETE /api/consultas/:id` - Eliminar consulta

### Vacunas
- `GET /api/vacunas` - Obtener todas las vacunas
- `GET /api/vacunas/paciente/:id_paciente` - Vacunas por paciente
- `GET /api/vacunas/:id` - Obtener una vacuna
- `POST /api/vacunas` - Crear vacuna
- `PUT /api/vacunas/:id` - Actualizar vacuna
- `DELETE /api/vacunas/:id` - Eliminar vacuna

### Recetas
- `GET /api/recetas` - Obtener todas las recetas
- `GET /api/recetas/paciente/:id_paciente` - Recetas por paciente
- `GET /api/recetas/:id` - Obtener una receta
- `POST /api/recetas` - Crear receta
- `PUT /api/recetas/:id` - Actualizar receta
- `DELETE /api/recetas/:id` - Eliminar receta

### Laboratorios
- `GET /api/laboratorios` - Obtener todos los laboratorios
- `GET /api/laboratorios/paciente/:id_paciente` - Laboratorios por paciente
- `GET /api/laboratorios/:id` - Obtener un laboratorio
- `POST /api/laboratorios` - Crear laboratorio
- `PUT /api/laboratorios/:id` - Actualizar laboratorio
- `DELETE /api/laboratorios/:id` - Eliminar laboratorio

### Facturas
- `GET /api/facturas` - Obtener todas las facturas
- `GET /api/facturas/paciente/:id_paciente` - Facturas por paciente
- `GET /api/facturas/:id` - Obtener una factura
- `POST /api/facturas` - Crear factura (genera número automático)
- `PUT /api/facturas/:id` - Actualizar factura
- `DELETE /api/facturas/:id` - Eliminar factura

### Pagos
- `GET /api/pagos` - Obtener todos los pagos
- `GET /api/pagos/factura/:id_factura` - Pagos por factura
- `GET /api/pagos/:id` - Obtener un pago
- `POST /api/pagos` - Crear pago (actualiza saldo de factura)
- `PUT /api/pagos/:id` - Actualizar pago
- `DELETE /api/pagos/:id` - Eliminar pago

### Citas
- `GET /api/citas` - Obtener todas las citas
- `GET /api/citas/paciente/:id_paciente` - Citas por paciente
- `GET /api/citas/:id` - Obtener una cita
- `POST /api/citas` - Crear cita
- `PUT /api/citas/:id` - Actualizar cita
- `DELETE /api/citas/:id` - Eliminar cita

### Recordatorios
- `GET /api/recordatorios` - Obtener todos los recordatorios
- `GET /api/recordatorios/paciente/:id_paciente` - Recordatorios por paciente
- `GET /api/recordatorios/:id` - Obtener un recordatorio
- `POST /api/recordatorios` - Crear recordatorio
- `PUT /api/recordatorios/:id` - Actualizar recordatorio
- `DELETE /api/recordatorios/:id` - Eliminar recordatorio

## 🗂️ Estructura del Proyecto

```
server/
├── config/
│   └── database.js       # Configuración MongoDB
├── models/
│   ├── Paciente.js
│   ├── Consulta.js
│   ├── Vacuna.js
│   ├── Receta.js
│   ├── Laboratorio.js
│   ├── Factura.js
│   ├── Pago.js
│   ├── Cita.js
│   └── Recordatorio.js
├── routes/
│   ├── pacientes.js
│   ├── consultas.js
│   ├── vacunas.js
│   ├── recetas.js
│   ├── laboratorios.js
│   ├── facturas.js
│   ├── pagos.js
│   ├── citas.js
│   └── recordatorios.js
├── .env.example
├── .gitignore
├── package.json
├── server.js             # Punto de entrada
└── README.md
```

## 🔐 MongoDB Atlas Setup

1. Crear cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crear un nuevo cluster
3. Configurar acceso de red (IP Whitelist)
4. Crear usuario de base de datos
5. Obtener connection string
6. Reemplazar en `.env`

## 📝 Notas

- El servidor usa puerto 5000 por defecto
- CORS está habilitado para desarrollo
- Los IDs de MongoDB son ObjectId, no números enteros
- Las facturas generan número automático (FAC-000001, FAC-000002, etc.)
- Los pagos actualizan automáticamente el saldo de las facturas
- Todas las fechas se manejan como Date de JavaScript/MongoDB
