function fraseMasLarga(frase){

    let palabras = frase.split(" ");
    let palabraMayor='';
    for(let i = 0;palabras.length;i++){

if(palabra[i].length>palabraMayor){
    palabraMayor=palabra[i];
}

    }

    return palabraMayor;


}

let frase=window.prompt('Introduce una frase: ');

window.alert('La palbra más larga de la frase '+frase+" es: "+fraseMasLarga(frase));