// backend/src/config/db.js
// Conexión a MySQL (mysql2/promise) - estilo estudiante: simple y claro

const mysql = require("mysql2/promise");
require("dotenv").config();

// Creamos un "pool" para no abrir/cerrar conexiones a cada rato
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "inventario_app",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
