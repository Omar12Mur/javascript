// Los arrays (o arreglos) son estructuras que nos permiten almacenar múltiples valores en una sola variable.
// Imagínalos como una lista de compras o una fila de casilleros donde cada uno tiene un número de posición (índice),
// empezando siempre desde el 0.En JavaScript, un array se ve así:let frutas = ["Manzana", "Pera", "Banano"];

// 3 de las funciones (métodos) más útiles con un ejemplo práctico:

// 1. push()Sirve para agregar un elemento al final del array. Es como cuando alguien más se suma a una fila.
// 2. pop()Sirve para eliminar el último elemento del array. Útil cuando quieres deshacer la última acción o quitar el último ítem de una lista.
// 3. includes()Sirve para buscar si un elemento existe dentro del array. Devuelve true si lo encuentra y false si no.


// Creamos nuestro array inicial
let listaEspera = ["Juan", "Maria", "Pedro"];
console.log("Lista inicial:", listaEspera);

// 1. Usando push() - Llega un nuevo paciente
let nuevoPaciente = prompt("Ingrese el nombre del nuevo paciente:");
listaEspera.push(nuevoPaciente);
console.log("Se unió un paciente. Lista actualizada:", listaEspera);

// 2. Usando includes() - Verificamos si alguien está en la lista
let buscar = prompt("¿A quién buscas en la lista?");
if (listaEspera.includes(buscar)) {
    console.log("✅ " + buscar + " sí está en la lista de espera.");
} else {
    console.log("❌ " + buscar + " no se encuentra registrado.");
}

// 3. Usando pop() - El último paciente se cansó de esperar y se fue
let pacienteSeFue = listaEspera.pop();
console.log("El paciente " + pacienteSeFue + " se retiró.");
console.log("Lista final después de la salida:", listaEspera);
