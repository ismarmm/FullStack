const express = require("express")
const router = express.Router()
const Juego = require("../models/juego")

router.get("/", async (req, res) => {
  const filtro = {}

  if (req.query.plataforma) {
    filtro.plataforma = req.query.plataforma
  }

  if (req.query.max) {
    const max = Number(req.query.max)
    if (isNaN(max)) {
      return res.status(400).json({ error: "max debe ser un número" })
    }
    filtro.precio = { $lte: max }
  }

  const arrayJuegos = await Juego.find(filtro).sort({ titulo: 1 })
  res.json(arrayJuegos)
})

router.get("/:id", async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id)
    if (!juego) {
      return res.status(404).json({ error: "Juego no encontrado" })
    }
    res.json(juego)

  } catch (error) {
    res.status(400).json({ error: "Id no válido" })
  }
})

router.post("/", async (req, res) => {
  const datos = req.body

  try {
    const juego = await Juego.create(datos)
    res.status(201).json(juego)

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Ya existe un juego con ese título" })
    }
    res.status(400).json({ error: "Revisa los datos: título, plataforma y precio (0 o más) son obligatorios" })
  }
})

router.put("/:id", async (req, res) => {
  try {
    const juego = await Juego.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after", runValidators: true })
    if (!juego) {
      return res.status(404).json({ error: "Juego no encontrado" })
    }
    res.json(juego)

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Ya existe un juego con ese título" })
    }
    res.status(400).json({ error: "Id o datos no válidos" })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id)
    if (!juego) {
      return res.status(404).json({ error: "Juego no encontrado" })
    }
    res.status(204).end()

  } catch (error) {
    res.status(400).json({ error: "Id no válido" })
  }
})

module.exports = router
