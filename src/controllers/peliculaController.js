const Pelicula = require("../models/peliculaModel");

// Obtener todas las películas con datos completos
const getPeliculas = async (req, res) => {
  try {
    const peliculas = await Pelicula.find()
      .populate("genero", "nombre")
      .populate("director", "nombre estado")
      .populate("productora", "nombre slogan descripcion estado")
      .populate("tipo", "nombre descripcion");
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener las películas" });
  }
};

// Crear una película con referencias
const createPelicula = async (req, res) => {
  try {
    const { titulo, descripcion, año, genero, director, productora, tipo } = req.body;

    const nuevaPelicula = new Pelicula({
      titulo,
      descripcion,
      año,
      genero,
      director,
      productora,
      tipo
    });

    await nuevaPelicula.save();
    res.status(201).json(nuevaPelicula);
  } catch (error) {
    res.status(400).json({ error: "Error al crear la película" });
  }
};

// Actualizar una película
const updatePelicula = async (req, res) => {
  try {
    const { id } = req.params;
    const peliculaActualizada = await Pelicula.findByIdAndUpdate(id, req.body, { new: true })
      .populate("genero", "nombre")
      .populate("director", "nombre")
      .populate("productora", "nombre")
      .populate("tipo", "nombre");

    if (!peliculaActualizada) {
      return res.status(404).json({ error: "Película no encontrada" });
    }

    res.json(peliculaActualizada);
  } catch (error) {
    res.status(400).json({ error: "Error al actualizar la película" });
  }
};

// Eliminar una película
const deletePelicula = async (req, res) => {
  try {
    const { id } = req.params;
    const peliculaEliminada = await Pelicula.findByIdAndDelete(id);

    if (!peliculaEliminada) {
      return res.status(404).json({ error: "Película no encontrada" });
    }

    res.json({ mensaje: "Película eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la película" });
  }
};


module.exports = {
  getPeliculas,
  createPelicula,
  updatePelicula,
  deletePelicula
};

