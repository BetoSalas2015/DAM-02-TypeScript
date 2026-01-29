"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function saludar(nombre, apellido) {
    if (apellido) {
        return `Hola, ${nombre} ${apellido}`;
    }
    else {
        return `Hola, ${nombre}`;
    }
}
console.log(saludar("Roberto")); // Output: Hola, Roberto
console.log(saludar("Roberto", "Salazar")); // Output: Hola, Roberto Salazar
