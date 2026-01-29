"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Matematicas {
    static calcularAreaCirculo(radio) {
        return this.PI * radio ** 2;
    }
    static calcularPerimetroCirculo(radio) {
        return 2 * this.PI * radio;
    }
}
Matematicas.PI = 3.14159;
console.log(Matematicas.PI); // Output: 3.14159
console.log(Matematicas.calcularAreaCirculo(5)); // Output: 78.53975
console.log(Matematicas.calcularPerimetroCirculo(5)); // Output: 31.4159
