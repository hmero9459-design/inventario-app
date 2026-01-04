// backend/src/routes/categories.routes.js
// Rutas de categorías - conectan URL -> controller

const express = require("express");
const router = express.Router();

// Importamos EXACTO el nombre exportado del controller
const { getCategories } = require("../controllers/categories.controller");

// GET /api/categories
router.get("/", getCategories);

module.exports = router;
