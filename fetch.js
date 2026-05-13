// La función fetch() es una herramienta moderna de JavaScript que permite realizar peticiones HTTP (como obtener o enviar datos)
// a un servidor de forma asíncrona. Es la evolución de la antigua tecnología XMLHttpRequest.

// Básicamente, fetch le dice al navegador: "Ve a esta dirección, tráeme la información que encuentres y avísame cuando termines".

// ¿Cómo funciona?
// Cuando ejecutas fetch(), la función devuelve inmediatamente una Promesa.

// Si la petición se completa, la promesa se resuelve en un objeto Response (la respuesta del servidor).

// Si hay un error de red, la promesa se rechaza.

// Ejemplo 1: Obtener datos (Petición GET)
// Este es el uso más común: traer información de una API (una base de datos externa).


// Hacemos la petición a una URL
fetch('https://jsonplaceholder.typicode.com/users/1')
    .then(respuesta => {
    // La respuesta no es directamente legible, hay que convertirla a JSON
    return respuesta.json();
    })
    .then(datos => {
    // Aquí ya tenemos los datos listos para usar
    console.log("Nombre del usuario:", datos.name);
    })
    .catch(error => {
    // Si hay un error (ej. no hay internet), se captura aquí
    console.error("Hubo un problema:", error);
    });


