const express = require("express")
const router = express.Router()
const Juego = require("../models/juego")

router.get("/", async (req, res) => {
  const arrayJuegos = await Juego.find().sort({ titulo: 1 })
  res.render("juegos", { titulo: "Juegos", arrayJuegos })
})

router.get("/baratos", async (req, res) => {
  const arrayJuegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 })
  res.render("juegos", { titulo: "Juegos de menos de 30 €", arrayJuegos })
})

router.get("/crear", (req, res) => {
  res.render("crear", {titulo: "Nuevo juego"})
})

router.post("/", async (req, res) => {
  const datos = req.body

  try {
    await Juego.create(datos)
    res.redirect("/juegos")

  } catch (error) {
    res.render("crear", {titulo: "Nuevo juego", datos, error: "Revisa los datos: titulo, plataforma y precio (0 o mas) son obligatorios"})
  }
})

router.get("/:id", async (req, res) => {

  try {
    const juego = await Juego.findById(req.params.id)
    if (!juego) {
      return res.render("detalle", {titulo: "Detalle", datos, error: "Juego no encontrado"})
    }
    res.render("detalle", {titulo: juego.titulo, juego})
  } catch (error) {
    res.render("detalle", {titulo: "Detalle", error: "Juego no encontrado"})
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id)
    if (!juego) {
      return res.json({estado: false, mensaje: "No se pudo eliminar"})
    }

    res.json({estado: true, mensaje: "Juego eliminado"})

  } catch (error) {
    res.json({estado: false, mensaje: "No se pudo eliminar"})
  }
})

router.put("/:id", async (req, res) => {
  try {
    const juego = await Juego.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true})

    if (!juego) {
      return res.json({estado: false, mensaje: "No se pudo editar: revisa los datos"})
    }

    res.json({estado: true, mensaje: "Juego editado"})

  } catch (error) {
    res.json({estado: false, mensaje: "No se pudo editar: revisa los datos"})
  }
})

module.exports = router
