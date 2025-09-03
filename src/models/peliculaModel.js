const mongoose = require("mongoose");

const peliculaSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    descripcion: { type: String, trim: true },
    año: { type: Number, required: true },

    // Referencias a otras colecciones
    genero: { type: mongoose.Schema.Types.ObjectId, ref: "Genero", required: true },
    director: { type: mongoose.Schema.Types.ObjectId, ref: "Director", required: true },
    productora: { type: mongoose.Schema.Types.ObjectId, ref: "Productora", required: true },
    tipo: { type: mongoose.Schema.Types.ObjectId, ref: "Tipo", required: true }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

const Pelicula = mongoose.model("Pelicula", peliculaSchema);


module.exports = Pelicula;
