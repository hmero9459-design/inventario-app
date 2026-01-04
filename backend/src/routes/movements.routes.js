const router = require("express").Router();
const { getMovements, createMovement } = require("../controllers/movements.controller");

// Si tienes middleware auth para proteger:
const auth = require("../middleware/auth");

// Historial
router.get("/", auth, getMovements);

// Crear IN/OUT
router.post("/", auth, createMovement);

module.exports = router;
