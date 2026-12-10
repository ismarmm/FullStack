// routes/plataformas.js -> plataformas desde MongoDB
const express = require('express')
const router = express.Router()
const Plataforma = require('../models/plataforma')

// GET /plataformas -> ordenadas por nombre
router.get('/', async (req, res) => {
  const arrayPlataformas = await Plataforma.find().sort({ nombre: 1 })
  res.render('plataformas', { titulo: 'Plataformas', arrayPlataformas })
})

module.exports = router
