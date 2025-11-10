const mongoose = require('mongoose');

/**
 * Configuración de conexión a MongoDB con buenas prácticas
 * - Connection pooling para mejor rendimiento
 * - Manejo de errores robusto
 * - Reconexión automática
 */
class Database {
  constructor() {
    this.connection = null;
  }

  /**
   * Conectar a MongoDB
   */
  async connect() {
    try {
      const options = {
        maxPoolSize: parseInt(process.env.DB_POOL_MAX) || 100,
        minPoolSize: parseInt(process.env.DB_POOL_MIN) || 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      };

      this.connection = await mongoose.connect(
        process.env.MONGODB_URI || 'mongodb://localhost:27017/usuarios_db',
        options
      );

      console.log('MongoDB conectado exitosamente');
      console.log(`Base de datos: ${this.connection.connection.name}`);
      console.log(`Host: ${this.connection.connection.host}`);

      // Manejo de eventos de conexión
      mongoose.connection.on('error', (err) => {
        console.error('Error en la conexión de MongoDB:', err);
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('MongoDB desconectado');
      });

      mongoose.connection.on('reconnected', () => {
        console.log('MongoDB reconectado');
      });

      return this.connection;
    } catch (error) {
      console.error('Error al conectar a MongoDB:', error.message);
      throw error;
    }
  }

  /**
   * Desconectar de MongoDB de manera segura
   */
  async disconnect() {
    try {
      await mongoose.connection.close();
      console.log('MongoDB desconectado correctamente');
    } catch (error) {
      console.error('Error al desconectar de MongoDB:', error.message);
      throw error;
    }
  }

  /**
   * Obtener el estado de la conexión
   */
  getConnectionState() {
    const states = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };
    return states[mongoose.connection.readyState];
  }
}

module.exports = new Database();


