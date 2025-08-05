import Perro from './Perro.js';

const listaPerros = [
    { nombre: "Winston", raza: "Schnauzer"},
    { nombre: "Fibbiana", raza: "Chihuahua mini mini"}
]

let registroPerros = () => {
    for (let perro of listaPerros){
        let canino = new Perro(perro.nombre, perro.raza);
        canino.datosCanino();
        canino.ladrar();
    }
}

registroPerros();