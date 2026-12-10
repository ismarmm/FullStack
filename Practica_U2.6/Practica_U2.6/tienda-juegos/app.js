const express = require('express')
const app = express()
const PORT = 3000

// ---------- Vistas (EJS) ----------
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')

// ---------- Rutas ----------
app.use('/', require('./routes/web'))
app.use('/juegos', require('./routes/juegos'))
app.use('/plataformas', require('./routes/plataformas'))

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'No encontrada' })
})

// ---------- Servidor ----------
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})
