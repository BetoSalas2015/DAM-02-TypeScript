class CuentaBancaria {
    public titular: string;
    private saldo: number;
    protected numeroCuenta: string;

    constructor(titular: string, saldo: number, numeroCuenta: string) {
        this.titular = titular;
        this.saldo = saldo;
        this.numeroCuenta = numeroCuenta;
    }

    public consultarSaldo(): number {
        return this.saldo;
    }

    private validarRetiro(monto: number): boolean {
        return monto > 0 && monto <= this.saldo;
    }

    public retirar(monto: number): void {
        if (this.validarRetiro(monto)) {
            this.saldo -= monto;
            console.log(`Retiro exitoso. Saldo actual: ${this.saldo}`);
        } else {
            console.log("Retiro inválido.");
        }
    }
}

const cuenta = new CuentaBancaria("Roberto", 1000, "123456789");
console.log(cuenta.titular); // Output: Roberto
console.log(cuenta.consultarSaldo()); // Output: 1000
// console.log(cuenta.saldo); // Error: 'saldo' es privado
cuenta.retirar(500); // Output: Retiro exitoso. Saldo actual: 500