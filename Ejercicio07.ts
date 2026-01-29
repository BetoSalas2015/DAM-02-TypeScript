function calcularDescuento(precio: number, descuento: number = 0.1): number {
    return precio - (precio * descuento);
}

console.log(calcularDescuento(100)); // Output: 90 (descuento del 10%)
console.log(calcularDescuento(100, 0.2)); // Output: 80 (descuento del 20%)