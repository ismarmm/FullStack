const express = require("express")
const Pelicula = require("../Models/pelicula")
const router = express.Router()

router.get("/", async (req, res) => {

    const totalPeliculas = await Pelicula.countDocuments() //si necesitas contar contenido total del objeto, cuenta cuantas tiene registrados la BBDD
    res.render("index", {titulo: "Pagina principal", totalPeliculas: totalPeliculas})
})

module.exports = router