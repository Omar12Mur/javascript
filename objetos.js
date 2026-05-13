// Objeto estudiante
const estudiante = {
    nombre: "Ana",
    edad: 21,
    carrera: "Ingeniería",
    promedio: 4.5
};

// --------------------
// Object.keys()
// --------------------
function mostrarKeys() {

    const claves = Object.keys(estudiante);

    let texto = "";

    for (let i = 0; i < claves.length; i++) {
        texto += claves[i] + "\n";
    }

    document.getElementById("resultadoKeys").textContent = texto;
}
// --------------------
// Object.values()
// --------------------
function mostrarValues() {

    const valores = Object.values(estudiante);

    let texto = "";

    for (let i = 0; i < valores.length; i++) {
    texto += "- " + valores[i] + "\n";
    }

    document.getElementById("resultadoValues").textContent = texto;
}

// --------------------
// Object.entries()
// --------------------
function mostrarEntries() {

    const entradas = Object.entries(estudiante);

    let texto = "";

    for (let i = 0; i < entradas.length; i++) {
    texto += entradas[i][0] + ": " + entradas[i][1] + "\n";
    }

    document.getElementById("resultadoEntries").textContent = texto;
}