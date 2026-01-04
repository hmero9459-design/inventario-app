// backend/src/routes/products.routes.js
// Rutas de productos (modo estudiante: simple)

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET /api/products -> lista productos con nombre de categoría
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        p.id, p.sku, p.name, p.price, p.stock, p.min_stock,
        c.name AS category
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      ORDER BY p.id DESC
    `);

    res.json(rows);
  } catch (error) {
    console.log("❌ Error en GET /products:", error.message);
    res.status(500).json({ message: "Error al obtener productos" });
  }
});

// POST /api/products -> crear producto
router.post("/", async (req, res) => {
  try {
    const { sku, name, price, stock, min_stock, category_id } = req.body;

    // Validaciones básicas
    if (!sku || !name || !category_id) {
      return res.status(400).json({ message: "SKU, Nombre y Categoría son obligatorios" });
    }

    await db.query(
      `INSERT INTO products (sku, name, price, stock, min_stock, category_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [sku, name, price || 0, stock || 0, min_stock || 0, category_id]
    );

    res.json({ message: "✅ Producto creado" });
  } catch (error) {
    console.log("❌ Error en POST /products:", error.message);
    res.status(500).json({ message: "Error al crear producto" });
  }
});

module.exports = router;
