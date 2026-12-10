const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')

router.get('/', async function (req, res) {
  const arrayJuegos = await Juego.find().sort({ titulo: 1 })
  res.render('juegos', { titulo: 'Juegos', arrayJuegos })
})

router.get('/baratos', async function (req, res) {
  const arrayJuegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 })
  res.render('juegos', { titulo: 'Juegos de menos de 30 €', arrayJuegos })
})

router.get('/crear', function (req, res) {
  res.render('crear', { titulo: 'Nuevo juego', error: null, datos: {} })
})

router.post('/', async function (req, res) {
  try {
    await Juego.create(req.body)
    res.redirect('/juegos')
  } catch (e) {
    res.render('crear', {
      titulo: 'Nuevo juego',
      error: 'Revisa los datos: titulo, plataforma y precio (0 o mas) son obligatorios',
      datos: req.body
    })
  }
})

router.get('/:id', async function (req, res) {
  try {
    const juego = await Juego.findById(req.params.id)
    if (juego === null) {
      res.render('detalle', { titulo: 'Detalle', juego: null, error: 'Juego no encontrado' })
    } else {
      res.render('detalle', { titulo: juego.titulo, juego: juego, error: null })
    }
  } catch (e) {
    res.render('detalle', { titulo: 'Detalle', juego: null, error: 'Juego no encontrado' })
  }
})

router.delete('/:id', async function (req, res) {
  try {
    const juego = await Juego.findByIdAndDelete(req.params.id)
    if (juego === null) {
      res.json({ estado: false, mensaje: 'El juego no existe' })
    } else {
      res.json({ estado: true, mensaje: 'Juego eliminado' })
    }
  } catch (e) {
    res.json({ estado: false, mensaje: 'No se pudo eliminar' })
  }
})

router.put('/:id', async function (req, res) {
  try {
    const juego = await Juego.findByIdAndUpdate(req.params.id, req.body, { runValidators: true })
    if (juego === null) {
      res.json({ estado: false, mensaje: 'El juego no existe' })
    } else {
      res.json({ estado: true, mensaje: 'Juego editado' })
    }
  } catch (e) {
    res.json({ estado: false, mensaje: 'No se pudo editar: revisa los datos' })
  }
})

module.exports = router
