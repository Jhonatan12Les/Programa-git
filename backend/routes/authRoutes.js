const express = require("express")

const router = express.Router();

const {
    register, 
    login,
    recoverPassword
} = require("../controllers/authController");

//registro 
router.post("/register", register);

//login 
router.post("/login", login);

//recuperar contraseña
router.post("recover", recoverPassword)

module.exports = router;