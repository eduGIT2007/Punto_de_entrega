function generarNumeroAleatorio()   {

let numero= Math.floor(Math.random()*(10-(-5)+1))+(-5);
return numero;


}

console.log("Generación de un numero aleatorio (-5,10): "+generarNumeroAleatorio());