const express = require('express');
const router = express.Router();
const generoController = require('../controllers/generoController');

// Ruta para obtener todos los géneros
router.get('/', generoController.obtenerGeneros);

// Ruta para crear un nuevo género
router.post('/', generoController.crearGenero);

module.exports = router;
