interface Vehiculo {
    marca: string;
    modelo: string;
    acelerar(): void;
    frenar(): void;
}

class Automovil implements Vehiculo {
    marca: string;
    modelo: string;
    private velocidad: number = 0;

    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }

    acelerar(): void {
        this.velocidad += 10;
        console.log(`${this.marca} ${this.modelo} acelera. Velocidad: ${this.velocidad} km/h`);
    }

    frenar(): void {
        this.velocidad = Math.max(0, this.velocidad - 10);
        console.log(`${this.marca} ${this.modelo} frena. Velocidad: ${this.velocidad} km/h`);
    }
}

const miAuto = new Automovil("Toyota", "Corolla");
miAuto.acelerar(); // Output: Toyota Corolla acelera. Velocidad: 10 km/h
miAuto.acelerar(); // Output: Toyota Corolla acelera. Velocidad: 20 km/h
miAuto.frenar(); // Output: Toyota Corolla frena. Velocidad: 10 km/h