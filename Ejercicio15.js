"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CuentaBancaria {
    constructor(titular, saldo, numeroCuenta) {
        this.titular = titular;
        this.saldo = saldo;
        this.numeroCuenta = numeroCuenta;
    }
    consultarSaldo() {
        return this.saldo;
    }
    validarRetiro(monto) {
        return monto > 0 && monto <= this.saldo;
    }
    retirar(monto) {
        if (this.validarRetiro(monto)) {
            this.saldo -= monto;
            console.log(`Retiro exitoso. Saldo actual: ${this.saldo}`);
        }
        else {
            console.log("Retiro inválido.");
        }
    }
}
const cuenta = new CuentaBancaria("Roberto", 1000, "123456789");
console.log(cuenta.titular); // Output: Roberto
console.log(cuenta.consultarSaldo()); // Output: 1000
// console.log(cuenta.saldo); // Error: 'saldo' es privado
cuenta.retirar(500); // Output: Retiro exitoso. Saldo actual: 500
