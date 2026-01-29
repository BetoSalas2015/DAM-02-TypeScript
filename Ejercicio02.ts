// Tipos de Datos
var nombre: String =  "Roberto Salazar"
var edad: number = 30;
var programador: boolean = true;
var lenguajes: Array<string> = ["C", "C++", "Java", "C#"];
var pareja: [string, number] = ["edad", 30];

enum meses {Enero, Febrero, Marzo, Abril, Mayo, Junio };
var calendario: meses = meses.Abril;
var nada: void = undefined;
var temporal: any = edad;

var Null: null = null;
var Undefined: undefined = undefined;

console.log(nombre + ", Edad: " + edad + ", Programa en " + lenguajes[2]);
