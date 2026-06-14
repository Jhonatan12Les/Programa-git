const mongoose = require("mongoose");

// Esquema del usuario

const userSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true,
    },

    correo: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,

    },

    contraseña: {
        type: String,
        required: true,
        minlength: 6
    },

    fechaCreacion: {
        type: Date,
        default: Date.now
    }
});
//exportar el modelo de usuario
module.exports = mongoose.model('User', userSchema);