"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Función anónima tradicional
let multiplicar = function (a, b) {
    return a * b;
};
// Arrow function equivalente
let multiplicarFlecha = (a, b) => a * b;
console.log(multiplicar(5, 3)); // Output: 15
console.log(multiplicarFlecha(5, 3)); // Output: 15
