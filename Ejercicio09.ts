// Función anónima tradicional
let multiplicar = function(a: number, b: number): number {
    return a * b;                                                                             
};

// Arrow function equivalente
let multiplicarFlecha = (a: number, b: number): number => a * b;

console.log(multiplicar(5, 3)); // Output: 15
console.log(multiplicarFlecha(5, 3)); // Output: 15