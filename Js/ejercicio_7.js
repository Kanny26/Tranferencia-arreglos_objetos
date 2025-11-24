// Control de edades: Cree un arreglo con edades de cinco personas. Recorra el
// arreglo usando for...of y muestre solo las edades mayores o iguales a 18.

//arreglo con edades de cinco personas
let edades = [5, 18, 15, 4, 35]


//for of para recorrer las edades del arreglo y solo mostrar los mayores de 18
for (const edad of edades) {
    if (edad >= 18){
        console.log("Edad mayor de 18: ", edad);
    }
}