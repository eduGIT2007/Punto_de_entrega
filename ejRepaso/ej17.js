let numeros=[23,12,45,7,26,89,102,54,3];
console.log('Array no ordenado: '+numeros)
numeros.sort(function(a, b) {
  return a - b;
});

console.log('Array ordenado: '+numeros);