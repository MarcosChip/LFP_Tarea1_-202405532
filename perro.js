export default class Perro {
    constructor(nombre, raza) {
        this.nombre = nombre;
        this.raza = raza;
    }

    ladrar() {
        console.log("woof woof");
    }

    datosCanino() {
        console.log(`Su nombre es ${this.nombre} y es ${this.raza}`);
    }
}