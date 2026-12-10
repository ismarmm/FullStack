require('dotenv').config({ quiet: true })
const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGODB_URI)
  .then(function () {
    console.log('Base de datos conectada')
  })
  .catch(function (err) {
    console.error('Error BD:', err.message)
  })

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use('/', require('./routes/web'))
app.use('/juegos', require('./routes/juegos'))
app.use('/plataformas', require('./routes/plataformas'))

app.use(function (req, res) {
  res.status(404).render('404', { titulo: 'Pagina no encontrada' })
})

app.listen(PORT, function () {
  console.log(`Servidor en http://localhost:${PORT}`)
})
