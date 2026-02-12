
const numa = document.getElementById("numeroa")
const numb = document.getElementById("numerob")

const resultado = document.getElementById("resultado")


function sumar() {

    let A = parseFloat(numeroa.value)
    let B = parseFloat(numerob.value)
    resultado.innerText = A + B

}

function restar() {
    let A = parseFloat(numeroa.value)
    let B = parseFloat(numerob.value)
    resultado.innerText = A - B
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