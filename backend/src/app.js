// backend/src/app.js
// App de Express (sin levantar servidor aquí)

const express = require("express");
const cors = require("cors");

const productsRoutes = require("./routes/products.routes");
const categoriesRoutes = require("./routes/categories.routes");
const authRoutes = require("./routes/auth.routes");
const movementsRoutes = require("./routes/movements.routes");

const app = express();

// Middleware básico
app.use(cors());
app.use(express.json());

// Rutas API (compatibles con /products y /api/products)
app.use("/products", productsRoutes);
app.use("/categories", categoriesRoutes);
app.use("/movements", movementsRoutes);

app.use("/api/products", productsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/movements", movementsRoutes);

app.use("/api/auth", authRoutes);


// Ruta base (opcional, solo para test)
app.get("/", (req, res) => {
  res.send("API Inventario funcionando");
});

module.exports = app;
