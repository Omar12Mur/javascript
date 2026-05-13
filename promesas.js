// 1. Seleccionamos los elementos del HTML por su ID
const boton = document.getElementById("btnEjecutar");
const texto = document.getElementById("resultado1");

// 2. Definimos la función que contiene la lógica
const consultarBaseDeDatos = () => {
    
    // 3. Cambiamos el texto visual antes de empezar
    texto.innerText = "Buscando en la base de datos...";
    
    // 4. Creamos la Promesa (el contrato)
    const promesa = new Promise((resolve, reject) => {
        // Simulamos un resultado aleatorio (éxito o fallo)
        const exito = Math.random() > 0.5;

        // 5. Simulamos un retraso de 2 segundos (asincronía)
        setTimeout(() => {
            if (exito) {
                resolve("✅ Usuario encontrado: Juan Pérez"); // Se ejecuta el .then()
            } else {
                reject("❌ Error: Usuario no existe"); // Se ejecuta el .catch()
            }
        }, 2000);
    });

    // 6. Consumimos la promesa (manejamos los resultados)
    promesa
        .then(mensaje => {
            // Se ejecuta si la promesa fue exitosa (resolve)
            texto.innerText = mensaje;
        })
        .catch(error => {
            // Se ejecuta si la promesa falló (reject)
            texto.innerText = error;
        });
};

// 7. Asignamos la función al evento 'click' del botón
boton.addEventListener("click", consultarBaseDeDatos);
