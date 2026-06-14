const User = require("../models/User");
const bcrypt = require("bcryptjs");



// REGISTRO DE USUARIO

const register = async (req, res) => {
  try {
    const { nombre, correo, contraseña } = req.body;

    // Validación básica
    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({
        ok: false,
        mensaje: "Todos los campos son obligatorios"
      });
    }

    // Verificar si el correo ya existe
    const usuarioExiste = await User.findOne({ correo });

    if (usuarioExiste) {
      return res.status(400).json({
        ok: false,
        mensaje: "El correo ya está registrado"
      });
    }

    // Encriptar contraseña
    const salt = await bcrypt.genSalt(10);

    const passwordHash = await bcrypt.hash(contraseña, salt);

    // Crear usuario
    const nuevoUsuario = new User({
      nombre,
      correo,
      contraseña: passwordHash
    });

    // Guardar usuario
    await nuevoUsuario.save();

    res.status(201).json({
      ok: true,
      mensaje: "Usuario registrado correctamente",
      usuario: {
        id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        correo: nuevoUsuario.correo
      }
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
      error: error.message
    });
  }
};



// LOGIN

const login = async (req, res) => {
  try {

    const { correo, contraseña } = req.body;

    // Validación
    if (!correo || !contraseña) {
      return res.status(400).json({
        ok: false,
        mensaje: "Correo y contraseña son obligatorios"
      });
    }

    // Buscar usuario
    const usuario = await User.findOne({ correo });

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        mensaje: "Usuario no encontrado"
      });
    }

    // Comparar contraseña
    const passwordCorrecta = await bcrypt.compare(
      contraseña,
      usuario.contraseña
    );

    if (!passwordCorrecta) {
      return res.status(401).json({
        ok: false,
        mensaje: "Contraseña incorrecta"
      });
    }

    // Respuesta exitosa
    res.status(200).json({
      ok: true,
      mensaje: "Inicio de sesión exitoso",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        correo: usuario.correo
      }
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
      error: error.message
    });
  }
};



// RECUPERAR CONTRASEÑA

const recoverPassword = async (req, res) => {

  try {

    const { correo } = req.body;

    if (!correo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debe enviar un correo"
      });
    }

    // Buscar usuario
    const usuario = await User.findOne({ correo });

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        mensaje: "El correo no existe"
      });
    }

    // Simulación de recuperación
    res.status(200).json({
      ok: true,
      mensaje: `Se envió un enlace de recuperación al correo ${correo}`
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
      error: error.message
    });
  }

};


// Exportaciones
module.exports = {
  register,
  login,
  recoverPassword
};