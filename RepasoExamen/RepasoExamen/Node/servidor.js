const alumnos = require("./alumnos")
const http = require("http")
const servidor = http.createServer((req, res) => {
    const url = new URL(req.url , "http://localhost")

    if(url.pathname === "/"){
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        })
        res.end(`
            <h1>inicio</h1>
            <p><a href = "http://localhost:3000/alumnos"> alumnos </a> </p>
            <p><a href = "http://localhost:3000/api"> api </a> </p>`)
    }

    else if(url.pathname === "/alumnos"){
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        })
        var html = `<ul>`
        alumnos.listaalumnos.forEach(element => {
            var aprobado = "aprobado"
            if(element.Nota < 5){
                aprobado = "suspenso"
            }
            var li = `<li> ${element.Nombre} - ${element.Nota} - ${aprobado} </li>`

            html+= li // esto lo que hace es añadir los li al ul que luego cerramos fuera del for each 

        });
        html+= "</ul>"
        res.end(html)
    }


    else if(url.pathname === "/api"){
        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8' //si necesitas mostrar algo como json usa esta cabecera jesus lo he escrito yo te quiero vota pisoe
        })
        res.end(JSON.stringify(alumnos.listaalumnos)) // esto lo que hace junto con la cabecera nos enseña la lista que ya tenemos en formato json, pronta recuperacion <3
    }

    else if (url.pathname === "/buscar"){
        res.writeHead(200,{
            'Content-Type': 'text/html; charset=utf-8'
        })
        var nombre = url.searchParams.get("nombre") // esto es para buscar en la url jesus estas mas delgao apruebame
        var alumnoEncontrado = alumnos.listaalumnos.filter(alumno => alumno.Nombre == nombre) // busca el nombre en la lista que tenemos jeje god (cosa de jesus)
        var html = `<p>Indica un nombre </p>`
        if(nombre){
            if(!alumnoEncontrado){
                html = `<p> No se ha encontrado a ${nombre}`
            }
            else{
                html = `<p> ${nombre} tiene un ${alumnoEncontrado.Nota}`
            }
        }
        res.end(html)

    }
    
    else{
        res.writeHead(404,{
            'Content-Type': 'text/html; charset=utf-8'
        })
        res.end(`<h1> Pagina no encontrada mostro (apruebame porfa) </h1>`)
    }

})
servidor.listen(3000)



