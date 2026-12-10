const http = require("http")
const fs = require("fs")
const path = require("path")

const formulario = path.join(__dirname, "recursos", "formulario.html")
const firmas = []

const servidor = http.createServer((req, res) => {
    console.log(req.method, req.url)
    const url = new URL(req.url , "http://localhost")

    if(req.method === "GET" && url.pathname === "/"){
        fs.readFile(formulario, (err, datos) => {
            if(err){
                res.writeHead(500)
                res.end("Error al leer el fichero")
            }

            else{
                res.writeHead(200, {
                    'Content-Type': 'text/html; charset=utf-8'
                })
                res.end(datos)
            }
        })
    }

    else if(req.method === "GET" && url.pathname === "/firmas"){
        var nombre = url.searchParams.get("nombre")
        var resultado = firmas

        if(nombre){
            resultado = firmas.filter(firma => firma.nombre === nombre)
        }

        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        })
        res.end(JSON.stringify(resultado, null, 2))
    }

    else if(req.method === "POST" && url.pathname === "/firmar"){
        var cuerpo = ""

        req.on("data", chunk => {
            cuerpo += chunk
        })

        req.on("end", () => {
            var params = new URLSearchParams(cuerpo)
            var datos = Object.fromEntries(params)
            var nombre = datos.nombre.trim()
            var mensaje = datos.mensaje.trim()

            if(nombre === "" || mensaje === "" || mensaje.length > 200){
                res.writeHead(400, {
                    'Content-Type': 'text/html; charset=utf-8'
                })
                res.end(`<h1>Error 400</h1><p>Nombre y mensaje obligatorios, maximo 200 caracteres </p><a href="/">Volver</a>`)
            }

            else{
                firmas.push({nombre: nombre, mensaje: mensaje, fecha: new Date()})

                res.writeHead(201, {
                    'Content-Type': 'text/html; charset=utf-8'
                })
                res.end(`<h1>Gracias por firmar, ${nombre}</h1><a href="/">Volver</a>`)
            }
        })
    }

    else{
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8'
        })
        res.end(`<h1>Error 404</h1><a href="/">Volver</a>`)
    }
})
servidor.listen(3000, () => {
    console.log("Servidor en http://localhost:3000")
})
