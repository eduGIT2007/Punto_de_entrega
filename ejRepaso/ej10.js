
let numeros=[1,2,4,7,89,5,34];

function EncontrarMayor(numeros){
  let mayor=Math.max(...numeros);
  return mayor;
}

console.log("El número mayor del array "+numeros+ " es: "+EncontrarMayor(numeros));