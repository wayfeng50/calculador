
const fechaInput = document.getElementById("fecha")
const ver = document.getElementById("edad")


function calcular() {
    const nacimiento = new Date(fechaInput.value)
    const hoy = new Date()
    

    if (!fechaInput.value) {
        alert("Por favor, selecciona una fecha")
        return
        
    }
    if (nacimiento > hoy) {
        alert ("Error: la persona aún no ha nacido ") 
        return  
    }

    

    let años = hoy.getFullYear() - nacimiento.getFullYear()
    let mes = hoy.getMonth() - nacimiento.getMonth();
    let dia = hoy.getDate() - nacimiento.getDate();
    if (mes < 0 || (mes == 0 && dia < 0)) {
        años--
    }


    ver.innerText = años
    
}
