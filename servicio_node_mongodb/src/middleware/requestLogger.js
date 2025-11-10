/**
 * Middleware para logging de requests
 * Registra todas las peticiones HTTP entrantes
 */
const requestLogger = (req, res, next) => {
  const start = Date.now();
  
  // Log cuando la respuesta finaliza
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logMessage = `${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`;
    
    // Log según código de estado
    if (res.statusCode >= 500) {
      console.error(`[ERROR] ${logMessage}`);
    } else if (res.statusCode >= 400) {
      console.warn(`[WARN] ${logMessage}`);
    } else {
      console.log(`[INFO] ${logMessage}`);
    }
  });
  
  next();
};

module.exports = requestLogger;


