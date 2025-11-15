/*

Crear un programa en Javascript que realice lo siguiente:
Debe solicitar al usuario la temperatura en grados Celsius por prompt o por un input.
Debe convertir la temperatura ingresada de grados Celsius a grados Fahrenheit y Kelvin
Debe imprimir ambos resultados por consola o por el DOM.
Debe ser capaz de identificar si los datos de entrada sean de tipo number, en caso contrario debe mandar un mensaje de error y volver a solicitar los datos.
Prueba tu programa con las siguientes entradas para asegurarte que funcione correctamente:
Entrada: 
45.
Salida
Grados Kelvin: 318.15
Grados Fahrenheit: 113. 
Entrada:
 14.
Salida
Grados Kelvin: 287.15
Grados Fahrenheit: 57.2. 
Pruébalo con los valores numéricos que se te ocurran.

*/
const prompt = require("prompt-sync")();

let celciusTem = prompt("Ingrese una temperatura en celcius para convertir: ");


while (celciusTem.match(/[a-zA-Z]/)) {
    console.log("No debe ingresar ningun caracter, solo digitos.");
    celciusTem = prompt("Ingrese una temperatura en celcius para convertir: ");
}

    function celciusToFahrenheit() {
        let result = (celciusTem * 1.8) + 32;
        return result;
    }

    function celciusToKelvin() {
        
        
        return parseInt(celciusTem) + 273.15;
    }
    console.log("Grados Fahrenheit: ",celciusToFahrenheit());
    console.log("Grados Kelvin: ", celciusToKelvin());
    




