// Los objetos en JavaScript son, en esencia, colecciones de propiedades relacionadas.
// Si piensas en un objeto como una "entidad" (como un auto o un usuario),
// las propiedades definen sus características y los métodos definen sus acciones.
// A diferencia de otros lenguajes, los objetos en JavaScript son extremadamente dinámicos:
// puedes añadir, modificar o eliminar propiedades en tiempo de ejecución.


// Conceptos Clave de los Objetos
// Estructura Clave-Valor: Cada propiedad tiene un nombre (clave) y un valor asociado 
// (que puede ser un número, string, otro objeto o una función).
// Sintaxis de Llaves: Se definen comúnmente usando la notación literal: { }.
// Métodos: Cuando una función es propiedad de un objeto, se le llama método.



// 1. Object.keys()
// Esta función devuelve un array que contiene todos los nombres de las propiedades (claves) de un objeto.
// Es ideal cuando necesitas iterar sobre los nombres de las columnas o campos.

const usuario = {
    nombre: "Elena",
    edad: 28,
    profesion: "Desarrolladora"
};

const claves = Object.keys(usuario);
console.log(claves); 
// Resultado: ["nombre", "edad", "profesion"]



// 2. Object.values()
// A diferencia de la anterior, esta devuelve un array con los valores correspondientes a esas propiedades. 
// Muy útil para realizar cálculos matemáticos o mostrar datos sin importar la clave.


const carrito = {
    pan: 1.50,
    leche: 0.99,
    cafe: 4.50
};

const precios = Object.values(carrito);
console.log(precios); 
// Resultado: [1.50, 0.99, 4.50]




// 3. Object.assign()
// Se utiliza para copiar los valores de todas las propiedades de uno o más objetos "fuente" a un objeto "destino". 
// Es la forma clásica de clonar objetos o combinar configuraciones.


const configuracionBase = { tema: "oscuro", notificaciones: true };
const ajustesUsuario = { tema: "claro" };

// Combina los objetos. El último sobreescribe al anterior si hay choques.
const configuracionFinal = Object.assign({}, configuracionBase, ajustesUsuario);

console.log(configuracionFinal);
// Resultado: { tema: "claro", notificaciones: true }