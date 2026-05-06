// const verdadero = true;
// const falso = false;


// const edad = prompt('por favor escriba la edad')

// if(isNaN(edad)){
//     alert('ingresaste un valor que no es un numero ')
// }else{
    
//     if(edad >= 18 ){
//         console.log(`Eres mayor de edad ${edad} años, puedes ingresar` )
// }else{
//     console.log(`Eres menor de edad tienes ${edad}, no puedes ingresar`)
//     }
// }
// console.log('finalizo programa ')


// *Investigar acerca de condicionales anidados y hacer un ejemplo

// Condicionales anidados en JavaScript ocurren cuando colocas una estructura if dentro de otra.
// Se utilizan para evaluar condiciones secundarias que dependen de que una condición primaria 
// se cumpla primero.

// Estructura y Funcionamiento
// En JavaScript, cada nivel de anidación se encierra entre llaves {}. La regla de oro es:
// el código interno solo se ejecuta si todas las condiciones externas resultaron verdaderas (true).


// Ejemplo

let pinBanco ='5555';
let saldoDisponible = '100'
let pinIngresado = prompt('Bienvenido, ingresa pin ');

if (pinIngresado === pinBanco){
    console.log("Pin Correcto")


let montoARetirar = Number(prompt("Tu saldo es de  $" + saldoDisponible  + ". Cuanto deseas Retirar"));

    if (montoARetirar > 0 && montoARetirar <= saldoDisponible){
        saldoDisponible -= montoARetirar;
        console.log("Retiro Exitoso");
        console.log("Has Retirado: $" + montoARetirar);
        console.log("Tu nuevo saldo es $"  + saldoDisponible);
    } else {
        console.log("Saldo insuficiente");
    }
    
}   else {
        console.log("Pin Incorrecto");
}


