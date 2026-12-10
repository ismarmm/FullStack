const express = require("express")
const Pelicula = require("../Models/pelicula")
const router = express.Router()

router.get("/", async (req, res) => {

    const peliculasArray = await Pelicula.find()
    res.render("peliculas", {titulo: "Pagina de peliculas", peliculasArray: peliculasArray})
})

router.get("/largas", async (req, res) => {

    const peliculasArray = await Pelicula.find({duracion: {$gte: 120}}) //gte: mayor igual que, gt: mayor que, lte: menor igual que, lt: menor que (de parte de Jesus)K1SS
    res.render("peliculas", {titulo: "Pagina de peliculas", peliculasArray: peliculasArray})
})

router.get("/nueva", async (req, res) => {

    res.render("crear", {titulo: "Pagina de crear peliculas"})
})

router.post("/", async (req, res) => {
    const datos = req.body

    try {
        await Pelicula.create(datos)
        res.redirect("/peliculas")
    } catch (error) {
        res.render("crear", {error: "Algo va mal, revisa", titulo: "Vuelve a probar a añadir", datos})
    }
})

module.exports = router