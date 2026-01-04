const db = require("../config/db");

// GET /movements  -> historial
exports.getMovements = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT sm.id, sm.type, sm.quantity, sm.note, sm.created_at,
             p.id AS product_id, p.sku, p.name AS product_name,
             u.id AS user_id, u.email AS user_email
      FROM stock_movements sm
      JOIN products p ON p.id = sm.product_id
      LEFT JOIN users u ON u.id = sm.user_id
      ORDER BY sm.created_at DESC, sm.id DESC
      LIMIT 200
      `
    );
    res.json(rows);
  } catch (err) {
    console.error("❌ Error getMovements:", err.message);
    res.status(500).json({ message: "Error al obtener movimientos" });
  }
};

// POST /movements  -> registra IN/OUT y actualiza stock
exports.createMovement = async (req, res) => {
  const { product_id, type, quantity, note } = req.body;

  // user_id (si tienes auth middleware que setea req.user)
  const user_id = req.user?.id || null;

  if (!product_id || !type || !quantity) {
    return res.status(400).json({ message: "Faltan campos obligatorios" });
  }

  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty <= 0) {
    return res.status(400).json({ message: "Cantidad inválida" });
  }

  if (!["IN", "OUT"].includes(type)) {
    return res.status(400).json({ message: "Tipo inválido (IN/OUT)" });
  }

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // 1) Traer stock actual con lock
    const [[prod]] = await conn.query(
      "SELECT id, stock FROM products WHERE id = ? FOR UPDATE",
      [product_id]
    );

    if (!prod) {
      await conn.rollback();
      return res.status(404).json({ message: "Producto no existe" });
    }

    const currentStock = Number(prod.stock || 0);
    const newStock = type === "IN" ? currentStock + qty : currentStock - qty;

    if (newStock < 0) {
      await conn.rollback();
      return res.status(400).json({ message: "Stock insuficiente para salida" });
    }

    // 2) Insert movimiento
    await conn.query(
      "INSERT INTO stock_movements (product_id, user_id, type, quantity, note) VALUES (?,?,?,?,?)",
      [product_id, user_id, type, qty, note || null]
    );

    // 3) Actualizar stock producto
    await conn.query("UPDATE products SET stock = ? WHERE id = ?", [newStock, product_id]);

    await conn.commit();
    res.status(201).json({ message: "Movimiento registrado", newStock });
  } catch (err) {
    await conn.rollback();
    console.error("❌ Error createMovement:", err.message);
    res.status(500).json({ message: "Error al registrar movimiento" });
  } finally {
    conn.release();
  }
};
