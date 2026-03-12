





//clasificar
function obtenerDatos() {
    return {
        a: parseFloat(numa.value) || 0,
        b: parseFloat(numb.value) || 0
    };
}

// calcular
function sumar() {
    const datos = obtenerDatos()
    resultado.innerText = datos.a + datos.b;
}

function restar() {
    const datos = obtenerDatos();
    resultado.innerText = datos.a - datos.b;
}

function multiplicar() {
    const datos = obtenerDatos();
    resultado.innerText = datos.a * datos.b;
}

function dividir() {
    const datos = obtenerDatos();
    if (datos.b === 0) {
        resultado.innerText = "No se puede dividir por 0";
    } else {
        resultado.innerText = datos.a / datos.b;
    }
}