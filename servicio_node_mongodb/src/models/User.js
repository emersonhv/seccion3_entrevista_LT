const mongoose = require('mongoose');

/**
 * Schema de Usuario con validaciones y buenas prácticas
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
      minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
      maxlength: [100, 'El nombre no puede exceder 100 caracteres'],
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Por favor ingrese un email válido',
      ],
      index: true,
    },
    age: {
      type: Number,
      min: [0, 'La edad no puede ser negativa'],
      max: [150, 'La edad no puede ser mayor a 150'],
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // Añade createdAt y updatedAt automáticamente
    versionKey: false,
  }
);

// Índice para mejorar las búsquedas
userSchema.index({ email: 1 });
userSchema.index({ name: 1 });

/**
 * Método para obtener representación JSON personalizada
 */
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  user.id = user._id;
  delete user._id;
  return user;
};

/**
 * Método estático para buscar usuarios activos
 */
userSchema.statics.findActive = function () {
  return this.find({ active: true });
};

const User = mongoose.model('User', userSchema);

module.exports = User;


