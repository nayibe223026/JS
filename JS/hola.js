//EJERCICIO 2
let lado = 2;

let area = lado * lado;

let perimetro = lado * 4;

//Área = lado * lado
//Perímetro = lado * 4

console.log(`Lado: ${lado}`)
console.log(`El área es ${area}`)
console.log(`El perímetro es ${perimetro}`)

//EJERCICIO 3

let nombre = prompt("¿Cuál es tu nombre?");

console.log(`Hola ${nombre}`);

//EJERCICIO 4

let n1= Number(prompt("Ingrese un número: "));
let n2= Number(prompt("Ingrese un número: "));
let n3= Number(prompt("Ingrese un número: "));  

let promedio = (n1 + n2 + n3) / 3;

console.log(`El promedio es ${promedio}`)

//EJERCICIO 5

let km = Number(prompt("Ingrese la distancia en kilómetros: "));

let lt = Number(prompt("Ingrese la cantidad de litros consumidos: "));

let consumo = km / lt;

console.log(`El consumo de combustible es ${consumo} km/l`)

//EJERCICIO 6

let hora = Number(prompt("Ingrese la hora a convertir: "));
let minutos = Number(prompt("Ingrese los minutos a convertir: "));
let segundos = (hora * 60 * 60) + (minutos * 60);

//EJERCICIO 7

n1 = Number(prompt("Ingrese un número de dos dígitos: "));
if (n1 < 10) {
    console.log("El número debe ser de 2 dígitos");
} else {
    let unidades = n1 % 10;
    let decenas = Math.floor(n1 / 10);
    console.log(`Unidades: ${unidades}, Decenas: ${decenas}`);
}