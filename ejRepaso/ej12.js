function sacarPares(numeros){

    let numerosPares= numeros.filter(num=> num%2==0);
    return numerosPares;
}


let numeros=[3,5,6,7,89,0,4,45,89,13,56];

console.log("Los numeros pares del array "+numeros+" son: "+sacarPares(numeros));