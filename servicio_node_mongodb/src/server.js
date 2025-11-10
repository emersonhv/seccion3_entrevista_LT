require('dotenv').config();
const express = require('express');
const cors = require('cors');
const database = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');

/**
 * Servicio de Usuarios con Node.js y MongoDB
 */
class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    this.setupMiddlewares();
    this.setupRoutes();
    this.setupErrorHandlers();
  }

  /**
   * Configuración de middlewares
   */
  setupMiddlewares() {
    // CORS
    this.app.use(cors());

    // Body parser
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    // Request logger
    this.app.use(requestLogger);
  }

  /**
   * Configuración de rutas
   */
  setupRoutes() {
    // Ruta de health check
    this.app.get('/', (req, res) => {
      res.json({
        success: true,
        message: 'API de Usuarios funcionando correctamente',
        version: '1.0.0',
        endpoints: {
          users: '/users',
          health: '/health',
        },
      });
    });

    // Health check endpoint
    this.app.get('/health', async (req, res) => {
      const dbState = database.getConnectionState();
      res.json({
        success: true,
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        database: {
          status: dbState,
          connected: dbState === 'connected',
        },
      });
    });

    // Rutas de usuarios
    this.app.use('/users', userRoutes);
  }

  /**
   * Configuración de handlers de error
   */
  setupErrorHandlers() {
    // 404 handler
    this.app.use(notFound);

    // Error handler global
    this.app.use(errorHandler);
  }

  /**
   * Iniciar servidor
   */
  async start() {
    try {
      // Conectar a la base de datos
      await database.connect();

      // Iniciar servidor HTTP
      this.server = this.app.listen(this.port, () => {
        console.log('\n========================================');
        console.log(`   Servidor iniciado correctamente`);
        console.log(`   Puerto: ${this.port}`);
        console.log(`   Entorno: ${process.env.NODE_ENV || 'development'}`);
        console.log(`   URL: http://localhost:${this.port}`);
        console.log('========================================\n');
      });

      // Manejo de señales de terminación
      this.setupGracefulShutdown();
    } catch (error) {
      console.error('Error al iniciar el servidor:', error);
      process.exit(1);
    }
  }

  /**
   * Configurar cierre graceful del servidor
   * Asegura que las conexiones se cierren correctamente
   */
  setupGracefulShutdown() {
    const shutdown = async (signal) => {
      console.log(`\n${signal} recibido. Cerrando servidor...`);
      
      // Cerrar servidor HTTP
      this.server.close(async () => {
        console.log('Servidor HTTP cerrado');
        
        try {
          // Cerrar conexión a la base de datos
          await database.disconnect();
          console.log('Todas las conexiones cerradas correctamente');
          process.exit(0);
        } catch (error) {
          console.error('Error al cerrar conexiones:', error);
          process.exit(1);
        }
      });

      // Forzar cierre después de 10 segundos
      setTimeout(() => {
        console.error('Forzando cierre del servidor');
        process.exit(1);
      }, 10000);
    };

    // Escuchar señales de terminación
    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    // Manejo de errores no capturados
    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection en:', promise);
      console.error('Razón:', reason);
    });

    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
      process.exit(1);
    });
  }
}

// Iniciar el servidor
const server = new Server();
server.start();

module.exports = server;

