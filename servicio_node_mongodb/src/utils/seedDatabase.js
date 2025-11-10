require('dotenv').config();
const database = require('../config/database');
const User = require('../models/User');

/**
 * Script para poblar la base de datos con datos de prueba
 * Útil para demos y pruebas rápidas
 */

const sampleUsers = [
  {
    name: 'Ana Martínez',
    email: 'ana@example.com',
    age: 25,
  },
  {
    name: 'Carlos López',
    email: 'carlos@example.com',
    age: 30,
  },
  {
    name: 'María García',
    email: 'maria@example.com',
    age: 28,
  },
  {
    name: 'Pedro Sánchez',
    email: 'pedro@example.com',
    age: 35,
  },
  {
    name: 'Laura Rodríguez',
    email: 'laura@example.com',
    age: 27,
  },
  {
    name: 'Jorge Fernández',
    email: 'jorge@example.com',
    age: 32,
  },
  {
    name: 'Isabel Torres',
    email: 'isabel@example.com',
    age: 29,
  },
  {
    name: 'Roberto Gómez',
    email: 'roberto@example.com',
    age: 41,
  },
];

async function seedDatabase() {
  try {
    console.log('Iniciando seed de la base de datos...\n');

    // Conectar a la base de datos
    await database.connect();

    // Limpiar datos existentes (opcional)
    const shouldClean = process.argv.includes('--clean');
    if (shouldClean) {
      console.log('Limpiando datos existentes...');
      await User.deleteMany({});
      console.log('Datos limpiados\n');
    }

    // Insertar usuarios de prueba
    console.log('Insertando usuarios de prueba...');
    const createdUsers = await User.insertMany(sampleUsers);
    
    console.log(`${createdUsers.length} usuarios creados exitosamente\n`);
    
    // Mostrar usuarios creados
    console.log('Usuarios creados:');
    createdUsers.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.name} (${user.email}) - ID: ${user._id}`);
    });

    console.log('\nSeed completado exitosamente');
  } catch (error) {
    console.error('Error durante el seed:', error.message);
    process.exit(1);
  } finally {
    await database.disconnect();
    process.exit(0);
  }
}

// Ejecutar el seed
seedDatabase();


