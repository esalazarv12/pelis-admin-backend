const Genero = require('../models/generoModel');

// Crear un nuevo género
exports.crearGenero = async (req, res) => {
  try {
    const genero = new Genero(req.body);
    await genero.save();
    res.status(201).json(genero);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Obtener todos los géneros
exports.obtenerGeneros = async (req, res) => {
  try {
    const generos = await Genero.find();
    res.json(generos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar género por ID
exports.actualizarGenero = async (req, res) => {
  try {
    const genero = await Genero.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!genero) return res.status(404).json({ error: 'Género no encontrado' });
    res.json(genero);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar género por ID
exports.eliminarGenero = async (req, res) => {
  try {
    const genero = await Genero.findByIdAndDelete(req.params.id);
    if (!genero) return res.status(404).json({ error: 'Género no encontrado' });
    res.json({ mensaje: 'Género eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
