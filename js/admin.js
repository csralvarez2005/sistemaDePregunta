// Admin: crea y publica preguntas (persistencia en localStorage)
document.addEventListener("DOMContentLoaded", () => {
  const model = new PreguntaModel();
  const view = new PreguntaView(document.getElementById("preguntasContainer"));
  const controller = new PreguntaController(model, view, new NoopLogger());

  // Cargar lo que ya exista
  const guardadas = JSON.parse(localStorage.getItem("preguntas") || "[]");
  controller.renderDesdeLista(guardadas);

  const input = document.getElementById("preguntaInput");
  document.getElementById("agregarPregunta").addEventListener("click", () => {
    controller.agregarPregunta(input.value);
    input.value = "";
    localStorage.setItem("preguntas", JSON.stringify(model.obtenerPreguntas()));
  });
});