//Importamos mogoose
const mongoose = require("mongoose");

//funcion para concetar MongoDB

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log(" MongoDB conectado correctamente");
  } catch (error) {
    console.log(" Error de conexión MongoDB:", error.message);

    // Finaliza el proceso si falla
    process.exit(1);
  }
};

// Exportamos la conexión
module.exports = connectDB;



