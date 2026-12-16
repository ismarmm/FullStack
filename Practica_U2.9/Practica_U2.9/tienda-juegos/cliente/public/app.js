const tabla = document.getElementById("juegos")
const total = document.getElementById("total")
const caja = document.getElementById("error")
const formulario = document.getElementById("formulario")

const cargar = async () => {
    caja.classList.add("d-none")

    try {
        const respuesta = await fetch("http://localhost:3000/api/juegos")
        const juegos = await respuesta.json()

        total.textContent = `Total: ${juegos.length} juegos`
        tabla.innerHTML = ""

        juegos.forEach(juego => {
            tabla.innerHTML += `
                <tr>
                    <td>${juego.titulo}</td>
                    <td>${juego.plataforma}</td>
                    <td>${juego.precio} €</td>
                    <td><button class="btn btn-danger btn-sm" data-id="${juego._id}">Borrar</button></td>
                </tr>`
        })

    } catch (error) {
        caja.textContent = "No se puede conectar con la API (¿servidor apagado o CORS?)"
        caja.classList.remove("d-none")
    }
}

formulario.addEventListener("submit", async (e) => {
    e.preventDefault()
    const datos = Object.fromEntries(new FormData(formulario))

    try {
        const respuesta = await fetch("http://localhost:3000/api/juegos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        })

        if (respuesta.status === 201) {
            formulario.reset()
            cargar()
        } else {
            const resultado = await respuesta.json()
            caja.textContent = resultado.error
            caja.classList.remove("d-none")
        }

    } catch (error) {
        caja.textContent = "No se puede conectar con la API (¿servidor apagado o CORS?)"
        caja.classList.remove("d-none")
    }
})

tabla.addEventListener("click", async (e) => {
    const id = e.target.dataset.id

    if (!id) {
        return
    }

    if (!confirm("¿Seguro que quieres borrar este juego?")) {
        return
    }

    try {
        const respuesta = await fetch(`http://localhost:3000/api/juegos/${id}`, { method: "DELETE" })

        if (respuesta.status === 204) {
            cargar()
        } else {
            const resultado = await respuesta.json()
            caja.textContent = resultado.error
            caja.classList.remove("d-none")
        }

    } catch (error) {
        caja.textContent = "No se puede conectar con la API (¿servidor apagado o CORS?)"
        caja.classList.remove("d-none")
    }
})

cargar()
