// Declaración de sobrecargas
function combinar(a: string, b: string): string;
function combinar(a: number, b: number): number;

// Implementación real
function combinar(a: any, b: any): any {
    if (typeof a === "string" && typeof b === "string") {
        return a + " " + b;
    } else if (typeof a === "number" && typeof b === "number") {
        return a + b;
    }
}

console.log(combinar("Hola", "Mundo")); // Output: Hola Mundo
console.log(combinar(10, 20)); // Output: 30