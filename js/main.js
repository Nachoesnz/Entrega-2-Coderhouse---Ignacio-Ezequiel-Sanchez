const nombre = prompt("Ingresar nombre")
const apellido = prompt("Ingresar Apellido")
const numeroDocumento = parseInt(prompt("Ingresar documento"))

alert("Hola " + nombre +" "+ apellido + " , de DNI: " + numeroDocumento +"." + " Hoy veremos las tareas de tu semana." )

let continuar = true
while (continuar){
    let mensajeAlUsuario;

        // bucle para que la persona no coloque otra respuesta distinta a "si" o "no".
        do {
        mensajeAlUsuario = prompt("Queres ver las tareas de la semana? (Ingrese 'Si' para continuar, en caso contrario 'No')");
        mensajeAlUsuario = mensajeAlUsuario.trim().toLowerCase();
        } 
        while (mensajeAlUsuario !== "si" && mensajeAlUsuario !== "no");


        if (mensajeAlUsuario === "si") {
            let diaDeLaSemana = prompt("Ingresar dia de la semana, para ver tarea del dia.")
                diaDeLaSemana = diaDeLaSemana.trim().toLowerCase();

            // Bucle para que al fallar, vuelva a consultar un dia real de la semana.
              while (
                diaDeLaSemana !== "lunes" &&
                diaDeLaSemana !== "martes" &&
                diaDeLaSemana !== "miercoles" &&
                diaDeLaSemana !== "jueves" &&
                diaDeLaSemana !== "viernes" &&
                diaDeLaSemana !== "sabado" &&
                diaDeLaSemana !== "domingo"
            ) {
                alert("La opcion ingresada no es un dia de la semana.");
                diaDeLaSemana = prompt("Reingresar dia (ej: Lunes, Martes...).");
                diaDeLaSemana = diaDeLaSemana.trim().toLowerCase();
            }
            ///

                switch(diaDeLaSemana) {
                    case "lunes":
                        alert("Cursar Javascript en CoderHouse !!")
                        break;
                    case "martes":
                        alert("Lavar el auto")
                        break;
                    case "miercoles":
                        alert("Hacer tarea de CoderHouse")
                        break;
                    case "jueves":
                        alert("Hacer compra semanal y averiguar por descuentos")
                        break;
                    case "viernes":
                        alert("Preparar el patio para visitas del domingo")
                        break;
                    case "sabado":
                        alert("Preparar el quincho y finalizar la tareas pendientes del curso")
                        break;
                    case "domingo":
                        alert("Hacer el asado y preparar un buen fernet")
                        break;
                    default:
                        alert("La opcion ingresada no es un dia de la semana.");
                        break;
                }

    }
        else {
            alert("Le deseamos un buen dia!.");
            continuar = false;
    }
}
