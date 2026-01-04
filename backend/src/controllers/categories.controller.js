// backend/src/controllers/categories.controller.js
// Controlador de categorías - funciones para la API

const db = require("../config/db");

// GET /api/categories
exports.getCategories = async (req, res) => {
  try {
    // Traemos solo lo necesario para el select del frontend
    const [rows] = await db.query(
      "SELECT id, name FROM categories ORDER BY name ASC"
    );
    return res.json(rows);
  } catch (error) {
    console.error("❌ Error getCategories:", error);
    return res.status(500).json({ message: "Error al obtener categorías" });
  }
};
