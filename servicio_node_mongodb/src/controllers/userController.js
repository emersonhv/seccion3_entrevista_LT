const User = require('../models/User');
const { validationResult } = require('express-validator');

/**
 * Controlador de Usuarios
 * Implementa las operaciones CRUD con manejo de errores adecuado
 */
class UserController {
  /**
   * Listar todos los usuarios
   * GET /users
   */
  async getAllUsers(req, res, next) {
    try {
      const { active, page = 1, limit = 10 } = req.query;
      
      // Construir query con filtros opcionales
      const query = {};
      if (active !== undefined) {
        query.active = active === 'true';
      }

      // Paginación
      const skip = (parseInt(page) - 1) * parseInt(limit);
      
      const [users, total] = await Promise.all([
        User.find(query)
          .select('-__v')
          .limit(parseInt(limit))
          .skip(skip)
          .sort({ createdAt: -1 })
          .lean(),
        User.countDocuments(query),
      ]);

      res.status(200).json({
        success: true,
        data: {
          users,
          pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener un usuario por ID
   * GET /users/:id
   */
  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      
      const user = await User.findById(id).select('-__v').lean();
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado',
        });
      }

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'ID de usuario inválido',
        });
      }
      next(error);
    }
  }

  /**
   * Crear un nuevo usuario
   * POST /users
   */
  async createUser(req, res, next) {
    try {
      // Validar datos de entrada
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors: errors.array(),
        });
      }

      const { name, email, age } = req.body;

      // Verificar si el email ya existe
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'El email ya está registrado',
        });
      }

      // Crear nuevo usuario
      const newUser = new User({
        name,
        email,
        age,
      });

      await newUser.save();

      res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: newUser,
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          message: 'El email ya está registrado',
        });
      }
      next(error);
    }
  }

  /**
   * Actualizar un usuario
   * PUT /users/:id
   */
  async updateUser(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors: errors.array(),
        });
      }

      const { id } = req.params;
      const { name, email, age, active } = req.body;

      // Verificar si el email ya existe en otro usuario
      if (email) {
        const existingUser = await User.findOne({ 
          email, 
          _id: { $ne: id } 
        });
        if (existingUser) {
          return res.status(409).json({
            success: false,
            message: 'El email ya está registrado',
          });
        }
      }

      const updatedUser = await User.findByIdAndUpdate(
        id,
        { name, email, age, active },
        { new: true, runValidators: true }
      ).select('-__v');

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Usuario actualizado exitosamente',
        data: updatedUser,
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'ID de usuario inválido',
        });
      }
      next(error);
    }
  }

  /**
   * Eliminar un usuario
   * DELETE /users/:id
   */
  async deleteUser(req, res, next) {
    try {
      const { id } = req.params;

      const deletedUser = await User.findByIdAndDelete(id);

      if (!deletedUser) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Usuario eliminado exitosamente',
        data: deletedUser,
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'ID de usuario inválido',
        });
      }
      next(error);
    }
  }

  /**
   * Eliminación lógica (soft delete)
   * PATCH /users/:id/deactivate
   */
  async deactivateUser(req, res, next) {
    try {
      const { id } = req.params;

      const user = await User.findByIdAndUpdate(
        id,
        { active: false },
        { new: true }
      ).select('-__v');

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Usuario desactivado exitosamente',
        data: user,
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'ID de usuario inválido',
        });
      }
      next(error);
    }
  }
}

module.exports = new UserController();


