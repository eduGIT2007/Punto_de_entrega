//Objeto persona
class persona{

  edad;
  nombre;
trabajo= new Trabajo("Granada", 1);

    constructor(edad, nombre){
        this.edad=edad;
        this.nombre=nombre;
    }


}
// Objeto trabajo
class Trabajo{

    lugar;
    id;
constructor(lugar,id){
    this.lugar=lugar;
    this.id=id;
}


}

usuario= new persona(19,"Eduardo")

//Mostramos todo
console.log(usuario);

console.table(usuario);