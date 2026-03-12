const numa = document.getElementById("numeroa") 
const numb = document.getElementById("numerob")
const listafinal = document.getElementById("listaHistorial")
const resultado = document.getElementById("resultado")

function historial(res) {

    const parrafo = document.createElement("p")
    parrafo.textContent = res
    listaHistorial.appendChild(parrafo)

    console.log("resultado:", res)
    
}



function sumar() {

    let A = parseFloat(numeroa.value)
    let B = parseFloat(numerob.value)
    let res = A+B
    historial(res)
    resultado.innerText="resultado: " + res;

}

function restar() {
    let A = parseFloat(numeroa.value)
    let B = parseFloat(numerob.value)
    let res = A-B
    historial(res)
    resultado.innerText="resultado: " + res;

    
}

    function multi() {
    let A = parseFloat(numeroa.value)
    let B = parseFloat(numerob.value)
    resultado.innerText = A * B

}

function divi() {
    let A = parseFloat(numeroa.value)
    let B = parseFloat(numerob.value)
    resultado.innerText = A / B
}