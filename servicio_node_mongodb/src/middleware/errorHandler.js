/**
 * Middleware de manejo de errores centralizado
 * Captura todos los errores y responde con un formato consistente
 */

/**
 * Handler para rutas no encontradas
 */
const notFound = (req, res, next) => {
  const error = new Error(`No encontrado - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Handler de errores global
 */
const errorHandler = (err, req, res, next) => {
  // Determinar el código de estado
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  // Log del error para debugging
  console.error('Error:', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method,
  });

  // Respuesta de error estructurada
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      error: err,
    }),
  });
};

module.exports = {
  notFound,
  errorHandler,
};


