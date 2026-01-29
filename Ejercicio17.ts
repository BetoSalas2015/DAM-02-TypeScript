class Animal {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    hacerSonido(): void {
        console.log(`${this.nombre} hace un sonido.`);
    }
}

class Perro extends Animal {
    raza: string;

    constructor(nombre: string, raza: string) {
        super(nombre); // Llama al constructor de la clase base
        this.raza = raza;
    }

    hacerSonido(): void {
        console.log(`${this.nombre} ladra: ¡Guau! ¡Guau!`);
    }

    mostrarInfo(): void {
        console.log(`${this.nombre} es un ${this.raza}.`);
    }
}

const miPerro = new Perro("Max", "Golden Retriever");
miPerro.hacerSonido(); // Output: Max ladra: ¡Guau! ¡Guau!
miPerro.mostrarInfo(); // Output: Max es un Golden Retriever.