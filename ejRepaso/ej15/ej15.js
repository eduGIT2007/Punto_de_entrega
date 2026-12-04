


  function esPrimo(n){
    if (n <= 1) {
        return false;
    }
    for(let i =2;i<n;i++){
        if(n%i==0){
            return false;
        }
    }
    return true;
  }

let limite = parseInt(window.prompt('Introduce un número: '))

let primos=[];
for(let i =1;i<=limite;i++){
    if(esPrimo(i)){
        primos.push(i);
    }
};

window.alert("Los numeros primos de "+limite+" son: "+ primos);