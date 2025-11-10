const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const userValidators = require('../middleware/validators');

/**
 * Rutas para el recurso de Usuarios
 * Implementa las operaciones CRUD con validaciones
 */

/**
 * @route   GET /users
 * @desc    Obtener todos los usuarios (con paginación y filtros)
 * @access  Public
 */
router.get('/', userValidators.listUsers, userController.getAllUsers);

/**
 * @route   GET /users/:id
 * @desc    Obtener un usuario por ID
 * @access  Public
 */
router.get('/:id', userController.getUserById);

/**
 * @route   POST /users
 * @desc    Crear un nuevo usuario
 * @access  Public
 */
router.post('/', userValidators.createUser, userController.createUser);

/**
 * @route   PUT /users/:id
 * @desc    Actualizar un usuario
 * @access  Public
 */
router.put('/:id', userValidators.updateUser, userController.updateUser);

/**
 * @route   DELETE /users/:id
 * @desc    Eliminar un usuario
 * @access  Public
 */
router.delete('/:id', userController.deleteUser);

/**
 * @route   PATCH /users/:id/deactivate
 * @desc    Desactivar un usuario (soft delete)
 * @access  Public
 */
router.patch('/:id/deactivate', userController.deactivateUser);

module.exports = router;


