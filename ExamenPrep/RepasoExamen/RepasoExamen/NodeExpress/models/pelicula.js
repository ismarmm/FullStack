const mongoose = require("mongoose"); // estas 2 cosas siempre 
const schema = new mongoose.Schema({
    texto: {type: String, required: true},  //todo llaves 
    director: {type: String, required: true},
    anio: {type: Number, required: true, min: 1900},
    duracion: {type: Number, required: true, min: 1} //min 0 el minimo que pide
})

const Pelicula = mongoose.model("Pelicula", schema, "peliculas") // estas peliculas es el nombre de las coleccion, nombre que le das al creal la BBDD 
module.exports = Pelicula