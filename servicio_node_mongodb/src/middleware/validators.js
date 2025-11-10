const { body, query } = require('express-validator');

/**
 * Validadores para las operaciones de usuarios
 */
const userValidators = {
  /**
   * Validación para crear un usuario
   */
  createUser: [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('El nombre es obligatorio')
      .isLength({ min: 2, max: 100 })
      .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
    body('email')
      .trim()
      .notEmpty()
      .withMessage('El email es obligatorio')
      .isEmail()
      .withMessage('Debe proporcionar un email válido')
      .normalizeEmail(),
    body('age')
      .optional()
      .isInt({ min: 0, max: 150 })
      .withMessage('La edad debe ser un número entre 0 y 150'),
  ],

  /**
   * Validación para actualizar un usuario
   */
  updateUser: [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
    body('email')
      .optional()
      .trim()
      .isEmail()
      .withMessage('Debe proporcionar un email válido')
      .normalizeEmail(),
    body('age')
      .optional()
      .isInt({ min: 0, max: 150 })
      .withMessage('La edad debe ser un número entre 0 y 150'),
    body('active')
      .optional()
      .isBoolean()
      .withMessage('El campo active debe ser un booleano'),
  ],

  /**
   * Validación para parámetros de query
   */
  listUsers: [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('La página debe ser un número positivo'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('El límite debe ser un número entre 1 y 100'),
    query('active')
      .optional()
      .isBoolean()
      .withMessage('El filtro active debe ser un booleano'),
  ],
};

module.exports = userValidators;


