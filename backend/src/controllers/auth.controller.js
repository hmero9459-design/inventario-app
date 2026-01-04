// backend/src/controllers/auth.controller.js
// ✅ Login SIMPLE para entregar tarea.
// Nota importante: NO es el usuario de MySQL. Es el usuario de la APP.

const jwt = require("jsonwebtoken");

// Credenciales demo (puedes cambiarlas en .env si quieres)
const APP_EMAIL = process.env.APP_EMAIL || "admin2@demo.com";
const APP_PASSWORD = process.env.APP_PASSWORD || "123456";

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== APP_EMAIL || password !== APP_PASSWORD) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // Token básico
    const token = jwt.sign({ email }, process.env.JWT_SECRET || "dev_secret", {
      expiresIn: "8h",
    });

    res.json({ token, user: { email } });
  } catch (error) {
    console.error("❌ Error login:", error);
    res.status(500).json({ message: "Error al iniciar sesión" });
  }
};
