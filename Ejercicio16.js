"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Empleado {
    constructor(salario) {
        this._salario = salario;
    }
    get salario() {
        return this._salario;
    }
    set salario(nuevoSalario) {
        if (nuevoSalario < 0) {
            console.log("Error: El salario no puede ser negativo.");
        }
        else {
            this._salario = nuevoSalario;
            console.log(`Salario actualizado a: ${this._salario}`);
        }
    }
}
const empleado = new Empleado(3000);
console.log(empleado.salario); // Output: 3000
empleado.salario = 3500; // Output: Salario actualizado a: 3500
empleado.salario = -100; // Output: Error: El salario no puede ser negativo.
