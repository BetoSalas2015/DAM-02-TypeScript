"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Tipos de Datos
var nombre = "Roberto Salazar";
var edad = 30;
var programador = true;
var lenguajes = ["C", "C++", "Java", "C#"];
var pareja = ["edad", 30];
var meses;
(function (meses) {
    meses[meses["Enero"] = 0] = "Enero";
    meses[meses["Febrero"] = 1] = "Febrero";
    meses[meses["Marzo"] = 2] = "Marzo";
    meses[meses["Abril"] = 3] = "Abril";
    meses[meses["Mayo"] = 4] = "Mayo";
    meses[meses["Junio"] = 5] = "Junio";
})(meses || (meses = {}));
;
var calendario = meses.Abril;
var nada = undefined;
var temporal = edad;
var Null = null;
var Undefined = undefined;
console.log(nombre + ", Edad: " + edad + ", Programa en " + lenguajes[2]);
