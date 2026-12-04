let Celsius=parseInt(window.prompt('Dime un grado Celsius que lo pase a Farenheit: '))
;

function Farenheit(n){
    return (n * 9/5) + 32
}


window.alert(Celsius+" pasado a Farenheit "+Farenheit(Celsius));