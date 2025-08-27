// === Modelo === (SRP)
class Pregunta {
  constructor(texto) {
    this.texto = texto;
    this.respuesta = null; // { valor: number, label: string }
  }
}

class PreguntaModel {
  constructor() {
    this.preguntas = [];
  }
  agregarPregunta(texto) {
    const nueva = new Pregunta(texto);
    this.preguntas.push(nueva);
    return nueva;
  }
  guardarRespuesta(index, valor, label) {
    if (this.preguntas[index]) {
      this.preguntas[index].respuesta = { valor: Number(valor), label };
    }
  }
  obtenerPreguntas() {
    return this.preguntas;
  }
}