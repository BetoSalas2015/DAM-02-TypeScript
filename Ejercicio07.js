"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calcularDescuento(precio, descuento = 0.1) {
    return precio - (precio * descuento);
}
console.log(calcularDescuento(100)); // Output: 90 (descuento del 10%)
console.log(calcularDescuento(100, 0.2)); // Output: 80 (descuento del 20%)
