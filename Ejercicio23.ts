class Motor {
    encender(): void {
        console.log("Motor encendido.");
    }

    apagar(): void {
        console.log("Motor apagado.");
    }
}

class Coche {
    private motor: Motor;
    marca: string;

    constructor(marca: string) {
        this.marca = marca;
        this.motor = new Motor();
    }

    arrancar(): void {
        console.log(`${this.marca} arrancando...`);
        this.motor.encender();
    }

    detener(): void {
        console.log(`${this.marca} deteniéndose...`);
        this.motor.apagar();
    }
}

const miCoche = new Coche("Honda");
miCoche.arrancar();
// Output: Honda arrancando...
// Output: Motor encendido.

miCoche.detener();
// Output: Honda deteniéndose...
// Output: Motor apagado.