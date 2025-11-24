// Notas de actividades: Cree un arreglo con seis notas numéricas. Recorra el arreglo
// usando for y calcule el promedio (no use funciones externas).

//arreglo con las seis notas
let notas = [2.5, 3.5, 4.2, 5.0, 4.8, 4.9]

//variable para almacenar la suma de cada nota
let suma = 0;

//for para recorrer las notas y sumarlas
for (let i = 0; i < notas.length; i++) {
    
    suma += notas[i];

}

//variable promedio para calcular el promedio
let promedio = suma / notas.length

//mostrar las notas iniciales y el promedio final
console.log("sus notas son: ",notas)

console.log("su promedio es: ",promedio)