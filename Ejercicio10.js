"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implementación real
function combinar(a, b) {
    if (typeof a === "string" && typeof b === "string") {
        return a + " " + b;
    }
    else if (typeof a === "number" && typeof b === "number") {
        return a + b;
    }
}
console.log(combinar("Hola", "Mundo")); // Output: Hola Mundo
console.log(combinar(10, 20)); // Output: 30
