"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function procesarDatos(datos, callback) {
    let suma = datos.reduce((acc, val) => acc + val, 0);
    callback(suma);
}
procesarDatos([1, 2, 3, 4, 5], (resultado) => {
    console.log("La suma es: " + resultado); // Output: La suma es: 15
});
