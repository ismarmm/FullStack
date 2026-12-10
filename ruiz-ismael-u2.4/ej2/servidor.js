const http = require("http")
const fs = require("fs")
const path = require("path")

const tipos = {
    ".html" : "text/html; charset=utf-8",
    ".css" : "text/css; charset=utf-8"
}

const servidor = http.createServer((req, res) => {
    console.log(req.method, req.url)

    var fichero = "404.html"
    var codigo = 404

    if(req.url === "/"){
        fichero = "index.html"
        codigo = 200
    }

    else if(req.url === "/contacto"){
        fichero = "contacto.html"
        codigo = 200
    }

    else if(req.url === "/estilos.css"){
        fichero = "estilos.css"
        codigo = 200
    }

    var ruta = path.join(__dirname, "paginas", fichero)
    var extension = path.extname(ruta)

    fs.readFile(ruta, (err, datos) => {
        if(err){
            res.writeHead(500)
            res.end("Error al leer el fichero")
        }

        else{
            res.writeHead(codigo, {
                'Content-Type': tipos[extension]
            })
            res.end(datos)
        }
    })
})
servidor.listen(3000, () => {
    console.log("Servidor en http://localhost:3000")
})
