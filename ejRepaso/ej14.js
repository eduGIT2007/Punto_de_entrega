
let palabra = 'Ana';
let palabraIntroduce=palabra.toLowerCase();
let palabraInversa =palabraIntroduce.split("").reverse().join("");

if(palabraIntroduce  == palabraInversa){
    console.log('Esta palabra es palíndromo')
}else{
    console.log('Esta palabra no es palindromo');
}