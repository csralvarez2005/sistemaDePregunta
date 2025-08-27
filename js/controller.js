class PreguntaController {
  constructor(model, view, logger = new NoopLogger()) {
    this.model = model;
    this.view = view;
    this.logger = logger; // DIP
  }

  agregarPregunta(texto) {
    const limpio = (texto || "").trim();
    if (!limpio) return;

    const index = this.model.obtenerPreguntas().length;
    const nueva = this.model.agregarPregunta(limpio);

    this.view.renderPregunta(nueva, index, ({ index, valor, label }) => {
      this.model.guardarRespuesta(index, valor, label);
      // 👇 pasamos el index como "key" para el debounce por pregunta
      this.logger.logRespuesta(nueva.texto, valor, label, index);
    });
  }

  // Renderiza lista preexistente (p.ej., desde localStorage)
  renderDesdeLista(lista) {
    (lista || []).forEach(q => this.agregarPregunta(q.texto));
  }
}