
function generarNumeroAleatorio()   {

let numero= Math.floor(Math.random()*(20-(1)+1))+(1);
return numero;
}
let conteo=[];
for(let i =0;i<100;i++){
    let numero=generarNumeroAleatorio();

    if (conteo[numero]) {
    conteo[numero]++;
  } else {
    conteo[numero] = 1;
  }
}

console.log("Cuenta de los números que aparecieron:");
for (let numero in conteo) {
  console.log(`Número ${numero}: apareció ${conteo[numero]} veces`);
}

