// Operadores Básicos
// Los operadores lógicos son herramientas que nos permiten combinar varias comparaciones en una sola línea.
// Son el motor detrás de la toma de decisiones complejas en la programación.En JavaScript,existen tres operadores principales:

// && ambas condiciones deben cumplirse--|| --!
let citaMedica = Number(prompt("Cuantas citas medicas al año vas (1-10)? "))
let numeroDeCita = Number(prompt("Cual es el numero de cita que tienes (1-2000)"))
let epsAtencion = prompt("Su Eps es Compensar (Si/No)").toLowerCase();
let estaVencido = prompt("¿Su carnet está vencido? (si/no)").toLowerCase();

if(((citaMedica >= 8 && numeroDeCita < 2000) ||  epsAtencion==="si") && !estaVencido ==="si") {
    console.log("Sera atendido")

    if(medicoAtencion ==="si"){
        console.log("por su eps Compensar ")
    } else{
        console.log("en un momento ")
    }

} else {
    if(estaVencido){
        console.log("lo sentimos su carnet esta vencido")
    }else{
        console.log("Lo sentimos no sera atendido el dia de hoy ")
    }

}




