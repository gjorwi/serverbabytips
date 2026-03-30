require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');

const Paciente = require('../models/Paciente');
const Consulta = require('../models/Consulta');
const Vacuna = require('../models/Vacuna');
const Receta = require('../models/Receta');
const Laboratorio = require('../models/Laboratorio');
const Factura = require('../models/Factura');
const Pago = require('../models/Pago');
const Cita = require('../models/Cita');
const Recordatorio = require('../models/Recordatorio');

const pacientesData = [
  {
    nombre: "Sofia",
    apellidos: "Garcia Lopez",
    fecha_nacimiento: new Date("2023-03-15"),
    sexo: "F",
    direccion: "Av. Principal #123",
    telefono: "555-0101",
    email: "garcia.sofia@email.com",
    alergias: "Ninguna conocida",
    tipo_sangre: "O+"
  },
  {
    nombre: "Mateo",
    apellidos: "Rodriguez Martinez",
    fecha_nacimiento: new Date("2021-07-22"),
    sexo: "M",
    direccion: "Calle 5 de Mayo #456",
    telefono: "555-0202",
    email: "rodriguez.mat@email.com",
    alergias: "Penicilina",
    tipo_sangre: "A+"
  },
  {
    nombre: "Valentina",
    apellidos: "Martinez Ruiz",
    fecha_nacimiento: new Date("2025-01-10"),
    sexo: "F",
    direccion: "Blvd. Las Flores #789",
    telefono: "555-0303",
    email: "martinez.val@email.com",
    alergias: "Ninguna conocida",
    tipo_sangre: "B+"
  },
  {
    nombre: "Diego",
    apellidos: "Hernandez Torres",
    fecha_nacimiento: new Date("2022-11-05"),
    sexo: "M",
    direccion: "Calle Roble #321",
    telefono: "555-0404",
    email: "hernandez.d@email.com",
    alergias: "Sulfas",
    tipo_sangre: "AB+"
  },
  {
    nombre: "Isabella",
    apellidos: "Lopez Mendoza",
    fecha_nacimiento: new Date("2024-06-18"),
    sexo: "F",
    direccion: "Av. Universidad #654",
    telefono: "555-0505",
    email: "lopez.isa@email.com",
    alergias: "Ninguna conocida",
    tipo_sangre: "O-"
  }
];

async function seedDatabase() {
  try {
    await connectDB();

    console.log('🗑️  Limpiando base de datos...');
    await Paciente.deleteMany({});
    await Consulta.deleteMany({});
    await Vacuna.deleteMany({});
    await Receta.deleteMany({});
    await Laboratorio.deleteMany({});
    await Factura.deleteMany({});
    await Pago.deleteMany({});
    await Cita.deleteMany({});
    await Recordatorio.deleteMany({});

    console.log('👶 Creando pacientes...');
    const pacientes = await Paciente.insertMany(pacientesData);
    console.log(`✅ ${pacientes.length} pacientes creados`);

    // Crear algunas consultas de ejemplo
    console.log('🩺 Creando consultas...');
    const consultas = await Consulta.insertMany([
      {
        id_paciente: pacientes[0]._id,
        fecha: new Date("2024-03-20"),
        motivo: "Control de rutina",
        peso: 12.5,
        talla: 85,
        perimetro_cefalico: 48,
        diagnostico: "Desarrollo normal",
        tratamiento: "Continuar con alimentación balanceada",
        monto: 50,
        moneda: "dolar",
        tipo_pago: "fisico",
        metodo_pago: "contado"
      },
      {
        id_paciente: pacientes[1]._id,
        fecha: new Date("2024-03-15"),
        motivo: "Fiebre y tos",
        peso: 18.2,
        talla: 105,
        diagnostico: "Infección respiratoria leve",
        tratamiento: "Antibiótico y reposo",
        monto: 75,
        moneda: "dolar",
        tipo_pago: "transferencia",
        metodo_pago: "contado"
      }
    ]);
    console.log(`✅ ${consultas.length} consultas creadas`);

    // Crear facturas de ejemplo
    console.log('💰 Creando facturas...');
    const facturas = await Factura.insertMany([
      {
        numero_factura: "FAC-000001",
        id_paciente: pacientes[0]._id,
        id_consulta: consultas[0]._id,
        fecha: new Date("2024-03-20"),
        monto_total: 50,
        saldo_pendiente: 0,
        moneda: "dolar",
        metodo_pago: "contado",
        tipo_pago: "fisico",
        estado: "pagada",
        usuario: "Dra. Pediatra"
      },
      {
        numero_factura: "FAC-000002",
        id_paciente: pacientes[1]._id,
        id_consulta: consultas[1]._id,
        fecha: new Date("2024-03-15"),
        monto_total: 75,
        saldo_pendiente: 25,
        moneda: "dolar",
        metodo_pago: "mixto",
        tipo_pago: "transferencia",
        estado: "abonada",
        usuario: "Dra. Pediatra"
      },
      {
        numero_factura: "FAC-000003",
        id_paciente: pacientes[2]._id,
        fecha: new Date("2024-03-10"),
        monto_total: 100,
        saldo_pendiente: 100,
        moneda: "dolar",
        metodo_pago: "credito",
        tipo_pago: "fisico",
        estado: "pendiente",
        usuario: "Dra. Pediatra"
      }
    ]);
    console.log(`✅ ${facturas.length} facturas creadas`);

    // Crear pagos de ejemplo
    console.log('💳 Creando pagos...');
    const pagos = await Pago.insertMany([
      {
        id_factura: facturas[0]._id,
        fecha_pago: new Date("2024-03-20"),
        monto: 50,
        tipo_pago: "fisico",
        usuario: "Dra. Pediatra"
      },
      {
        id_factura: facturas[1]._id,
        fecha_pago: new Date("2024-03-15"),
        monto: 50,
        tipo_pago: "transferencia",
        referencia: "REF-123456",
        usuario: "Dra. Pediatra"
      }
    ]);
    console.log(`✅ ${pagos.length} pagos creados`);

    // Crear vacunas de ejemplo
    console.log('💉 Creando vacunas...');
    const vacunas = await Vacuna.insertMany([
      {
        id_paciente: pacientes[0]._id,
        nombre: "BCG",
        fecha_aplicacion: new Date("2023-03-16"),
        dosis: "Única",
        lote: "BCG-2023-001"
      },
      {
        id_paciente: pacientes[0]._id,
        nombre: "Hepatitis B",
        fecha_aplicacion: new Date("2023-04-15"),
        dosis: "1ra",
        lote: "HEP-2023-045",
        proxima_dosis: new Date("2023-06-15")
      }
    ]);
    console.log(`✅ ${vacunas.length} vacunas creadas`);

    // Crear citas de ejemplo
    console.log('📅 Creando citas...');
    const citas = await Cita.insertMany([
      {
        id_paciente: pacientes[0]._id,
        fecha: new Date("2024-04-15"),
        hora: "10:00",
        motivo: "Control de 12 meses",
        estado: "programada"
      },
      {
        id_paciente: pacientes[1]._id,
        fecha: new Date("2024-04-10"),
        hora: "11:30",
        motivo: "Seguimiento infección respiratoria",
        estado: "programada"
      }
    ]);
    console.log(`✅ ${citas.length} citas creadas`);

    // Crear recordatorios de ejemplo
    console.log('🔔 Creando recordatorios...');
    const recordatorios = await Recordatorio.insertMany([
      {
        id_paciente: pacientes[0]._id,
        tipo: "vacuna",
        titulo: "Vacuna Hepatitis B - 2da dosis",
        descripcion: "Aplicar segunda dosis de Hepatitis B",
        fecha: new Date("2024-06-15"),
        completado: false
      },
      {
        id_paciente: pacientes[1]._id,
        tipo: "seguimiento",
        titulo: "Control post-tratamiento",
        descripcion: "Verificar evolución de infección respiratoria",
        fecha: new Date("2024-04-10"),
        completado: false
      }
    ]);
    console.log(`✅ ${recordatorios.length} recordatorios creados`);

    console.log('\n✨ Base de datos poblada exitosamente!');
    console.log('\n📊 Resumen:');
    console.log(`   - Pacientes: ${pacientes.length}`);
    console.log(`   - Consultas: ${consultas.length}`);
    console.log(`   - Facturas: ${facturas.length}`);
    console.log(`   - Pagos: ${pagos.length}`);
    console.log(`   - Vacunas: ${vacunas.length}`);
    console.log(`   - Citas: ${citas.length}`);
    console.log(`   - Recordatorios: ${recordatorios.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error);
    process.exit(1);
  }
}

seedDatabase();
