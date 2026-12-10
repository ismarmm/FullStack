const express = require('express')
const app = express()
const PORT = 3000

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))

app.use('/', require('./routes/web'))
app.use('/juegos', require('./routes/juegos'))
app.use('/plataformas', require('./routes/plataformas'))

app.use(function (req, res) {
  res.status(404).render('404', { titulo: 'Pagina no encontrada' })
})

app.listen(PORT, function () {
  console.log(`Servidor en http://localhost:${PORT}`)
})
