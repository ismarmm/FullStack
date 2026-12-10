const express = require('express')
const router = express.Router()

router.get('/', function (req, res) {
  res.render('index', { titulo: 'Inicio' })
})

router.get('/contacto', function (req, res) {
  res.render('contacto', { titulo: 'Contacto' })
})

module.exports = router
