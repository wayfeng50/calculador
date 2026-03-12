const textInput = document.getElementById("texto")
const boton = document.getElementById("btn")
const listaContenedor = document.getElementById("lista")
.trim()

function ejecutarBoton() {
    const contenedor = document.createElement("div")
   listaContenedor.appendChild(contenedor)

    const parrafo = document.createElement("p")
    parrafo.textContent = textInput.value
    contenedor.appendChild(parrafo)
    
    const button = document.createElement("button")
    button.textContent = "eliminar"
    contenedor.appendChild(button)
    
    function eliminar() {
        contenedor.remove()
    }
button.addEventListener("click", eliminar)


}

boton.addEventListener("click", ejecutarBoton)

