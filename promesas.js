// En JavaScript, una Promesa es un objeto que representa el éxito o el fracaso eventual de una operación asíncrona.
// Imagina que pides comida a domicilio: el restaurante te da un "ticket". Ese ticket no es la comida,
// pero es la promesa de que la recibirás. Mientras esperas, la promesa está pendiente. Si la comida llega, la promesa se cumple;
// si el restaurante se queda sin ingredientes, la promesa se rechaza.

// Estados de una Promesa
// Pending (Pendiente): Estado inicial, no se ha cumplido ni rechazado.

// Fulfilled (Cumplida): La operación se completó con éxito.

// Rejected (Rechazada): La operación falló.

// Ejemplo 1: Creación de una Promesa básica
// En este ejemplo, simulamos una validación de seguridad simple.


const comprobarPermiso = new Promise((resolve, reject) => {
    const tieneAcceso = true;

    if (tieneAcceso) {
    resolve("¡Acceso concedido!");
    } else {
    reject("Error: No tienes permisos.");
    }
});

// Consumiendo la promesa
comprobarPermiso
  .then((mensaje) => console.log(mensaje)) // Se ejecuta si hay éxito
  .catch((error) => console.error(error)); // Se ejecuta si hay error



// Ejemplo 2: Simulación de una operación asíncrona (API)
// Las promesas son vitales para tareas que toman tiempo, como descargar datos de un servidor.
// Usamos setTimeout para simular una espera de 2 segundos.

function obtenerDatosUsuario() {
    return new Promise((resolve, reject) => {
    console.log("Cargando datos...");
    
    setTimeout(() => {
    const exito = true;
    if (exito) {
        resolve({ id: 1, nombre: "Carlos" });
    } else {
        reject("No se pudo conectar con el servidor.");
    }
    }, 2000);
    });
}

// Usando la promesa
obtenerDatosUsuario()
    .then((usuario) => {
    console.log("Datos recibidos:", usuario.nombre);
    })
    .catch((err) => {
    console.log("Algo salió mal:", err);
    });