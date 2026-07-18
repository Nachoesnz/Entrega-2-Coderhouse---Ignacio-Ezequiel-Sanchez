const nombre = prompt("Ingresar nombre")
const apellido = prompt("Ingresar Apellido")
const numeroDocumento = parseInt(prompt("Ingresar documento"))

alert("Hola " + nombre +" "+ apellido + " , de DNI: " + numeroDocumento +"." + " Hoy veremos las tareas de tu semana." )

let continuar = true
while (continuar){
    let mensajeAlUsuario = prompt("Queres ver las tareas de la semana? (Ingrese 'Si' para continuar, en caso contrario 'No')")
        if (mensajeAlUsuario == "Si") {
            let diaDeLaSemana = prompt("Ingresar dia de la semana, para ver tarea del dia.")

                switch(diaDeLaSemana) {
                    case "Lunes":
                        alert("Cursar Javascript en CoderHouse !!")
                        break
                    case "Martes":
                        alert("Lavar el auto")
                        break
                    case "Miercoles":
                        alert("Hacer tarea de CoderHouse")
                        break
                    case "Jueves":
                        alert("Hacer compra semanal y averiguar por descuentos")
                        break
                    case "Viernes":
                        alert("Preparar el patio para visitas del domingo")
                        break
                    case "Sabado":
                        alert("Preparar el quincho y finalizar la tareas pendientes del curso")
                        break
                    case "Domingo":
                        alert("Hacer el asado y preparar un buen fernet")
                        break
                    default:
                        alert("La opcion ingresada no es un dia de la semana.")
                }

    }
        else {
            alert("Le deseamos un buen dia!.")
            break;
    }
}
