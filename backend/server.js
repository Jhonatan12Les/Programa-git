// Importaciones
const express = require("express");
const express = require("dotenv");
const cors = require("cors");

//configuracion variables entorno
dotenv.config();

//Incializacion 
const app = express();

//Conectar MongoDB
const connectDB = require("./config/db");

// Middlewares

//Permitir peticiones eternas
app.use(cors());

// Leer JSON
app.use(express.json());

//Rutas 

app.use("/api/auth", require("./routes/authRoutes"));

//Ruta base

app.get("/", (req, res) => {
    res.json({
        ok: true,
        mensaje:"API Cafe Jhona funcionando correctamente"
    });
});

//Manejo basico de errores

app.use((req, res) => {
    res.status(400).json({
        ok: false, 
        mensaje: "Ruta no encontrada"
    });
});

//Servidor 

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
});