// Arreglo de números
const numeros = [2, 4, 6, 8];

function mostrarCiclo() {

    let resultado = "";

  // CICLO FOR
    for (let i = 0; i < numeros.length; i++) {

    // Tomamos cada número
    let duplicado = numeros[i] * 2;

    // Lo agregamos al texto
    resultado += "Número original: " + numeros[i] + 
    " | Duplicado: " + duplicado + "\n";
    }

  // Mostramos en pantalla
    document.getElementById("resultado").textContent = resultado;
}


function mostrarForEach() {
    const frutas = ["Manzana", "Pera", "Uva", "Mango"];

    let texto = "";

    frutas.forEach(function(fruta) {
    texto += "Fruta: " + fruta + "\n";
    });

    document.getElementById("resultado2").textContent = texto;
}



