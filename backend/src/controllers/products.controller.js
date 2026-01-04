// backend/src/controllers/products.controller.js
const db = require("../config/db");

// GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.sku, p.name, p.price, p.stock, p.min_stock,
             c.name AS category
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      ORDER BY p.id DESC
    `);
    res.json(rows);
  } catch (error) {
    console.error("❌ Error getProducts:", error);
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

// POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const { sku, name, price, stock, min_stock, category_id } = req.body;

    // Validaciones básicas (para no romper BD)
    if (!sku || !name) return res.status(400).json({ message: "SKU y Nombre son obligatorios" });
    if (!category_id) return res.status(400).json({ message: "category_id es obligatorio" });

    const [result] = await db.query(
      `INSERT INTO products (sku, name, price, stock, min_stock, category_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [sku, name, Number(price), Number(stock), Number(min_stock), Number(category_id)]
    );

    res.json({ ok: true, id: result.insertId });
  } catch (error) {
    console.error("❌ Error createProduct:", error);
    res.status(500).json({ message: "Error al crear producto" });
  }
};
