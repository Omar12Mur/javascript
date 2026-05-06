// Los ciclos (o bucles) en JavaScript son estructuras de control que permiten ejecutar un bloque de código de forma 
// repetitiva mientras se cumpla una condición específica. Son fundamentales para automatizar tareas y, sobre todo, 
// para procesar colecciones de datos.

// Conceptos Básicos de los Ciclos
// Un ciclo generalmente consta de tres partes:

// Inicio: Donde se declara la variable de control (ej. let i = 0).

// Condición: El ciclo se ejecuta mientras esto sea verdadero (ej. i < 10).

// Actualización: El paso que modifica la variable para que el ciclo eventualmente termine (ej. i++).

// Ejemplos Prácticos con Arrays
// Los arrays y los ciclos van de la mano. Aquí te presento dos formas comunes de recorrerlos:

// 1. El ciclo for clásico
// Es el más versátil. Te permite tener un control total sobre el índice (la posición) del elemento que estás consultando.

// Escenario: Queremos duplicar el valor de cada número en una lista.


const numeros = [2, 4, 6, 8];
const duplicados = [];

for (let i = 0; i < numeros.length; i++) {
    // Accedemos al elemento usando el índice 'i'
    let resultado = numeros[i] * 1;
    duplicados.push(resultado);
}

console.log(duplicados); 
// Resultado: [4, 8, 12, 16]




// 2. El ciclo for...of
// Introducido en versiones más modernas de JavaScript (ES6),
// es mucho más limpio y fácil de leer cuando no necesitas manipular el índice, 
// sino simplemente trabajar con cada elemento directamente.
// Escenario: Filtrar nombres que tienen más de 5 letras.

const invitados = ["Ana", "Mauricio", "Luz", "Roberto", "Pau"];
const nombresLargos = [];

for (const nombre of invitados) {
    if (nombre.length > 5) {
        nombresLargos.push(nombre);
    }
}

console.log(nombresLargos); 
// Resultado: ["Mauricio", "Roberto"]