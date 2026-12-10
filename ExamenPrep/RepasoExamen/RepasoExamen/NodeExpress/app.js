require('dotenv').config({ quiet: true }) 
const express = require('express')
const mongoose = require('mongoose')
const app = express()
const PORT = process.env.PORT || 3000

// ---------- Base de datos ----------
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Base de datos conectada'))
  .catch((err) => console.error('Error BD:', err.message))

// ---------- Vistas (EJS) ----------
app.set('view engine', 'ejs')
app.set('views', __dirname + '/view')
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// ---------- Rutas ---------- SOLO CAMBIAN LAS RUTAS
app.use('/', require('./routes/web'))
app.use('/peliculas', require('./routes/pelicula'))


app.use((req, res) => {

    res.status(404).render("404", {titulo: "Pagina no encontrada"})
})

app.listen(PORT, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});