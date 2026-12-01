
function contarVocales(palabra){
 let contador=0;
  const vocales = "aeiouáéíóúüAEIOUÁÉÍÓÚÜ";

    for(let i =0;i<palabra.length;i++){
        if(vocales.includes(palabra[i])){
            contador++;
        }
    }
    return contador;

}

console.log("EL numero de vocales de la palabara Mariposa son "+contarVocales("Mariposa"));